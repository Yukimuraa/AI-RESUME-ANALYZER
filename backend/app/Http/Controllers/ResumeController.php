<?php

namespace App\Http\Controllers;

use App\Models\Resume;
use App\Services\ResumeTextExtractor;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ResumeController extends Controller
{
    public function __construct(
        private readonly ResumeTextExtractor $extractor
    ) {}

    // ──────────────────────────────────────────────────────────────
    // POST /api/resumes  — Upload a resume
    // ──────────────────────────────────────────────────────────────

    public function upload(Request $request): JsonResponse
    {
        $request->validate([
            'resume' => [
                'required',
                'file',
                'extensions:pdf,docx',
                'max:10240', // 10 MB in kilobytes
            ],
        ], [
            'resume.required'   => 'Please select a resume file to upload.',
            'resume.file'       => 'The uploaded item is not a valid file.',
            'resume.extensions' => 'Only PDF and DOCX files are accepted.',
            'resume.max'        => 'Resume file must not exceed 10 MB.',
        ]);

        $file         = $request->file('resume');
        $user         = $request->user();
        $originalName = $file->getClientOriginalName();
        $extension    = strtolower($file->getClientOriginalExtension());
        $uuid         = Str::uuid()->toString();
        $storedName   = "{$uuid}.{$extension}";
        $storagePath  = "resumes/{$user->id}";

        // Store file outside public web root using the local disk (storage/app/private/resumes/{user_id})
        $filePath = $file->storeAs($storagePath, $storedName, 'local');

        Log::info('[ResumeAI] Upload step 1: file stored', [
            'user_id'   => $user->id,
            'file_path' => $filePath,
            'file_size' => $file->getSize(),
        ]);

        // Create DB record with initial status
        $resume = Resume::create([
            'user_id'           => $user->id,
            'original_filename' => $originalName,
            'stored_filename'   => $storedName,
            'file_path'         => $filePath,
            'file_type'         => $extension,
            'file_size'         => $file->getSize(),
            'status'            => 'processing',
        ]);

        Log::info('[ResumeAI] Upload step 2: DB record created', [
            'resume_id' => $resume->id,
            'user_id'   => $resume->user_id,
            'status'    => $resume->status,
        ]);

        // Extract text from the stored file
        try {
            $absolutePath  = Storage::disk('local')->path($filePath);
            $extractedText = $this->extractor->extract($absolutePath, $extension);

            $resume->update([
                'status'         => 'processed',
                'extracted_text' => $extractedText,
            ]);

            Log::info('[ResumeAI] Upload step 3: text extracted', [
                'resume_id'    => $resume->id,
                'text_length'  => strlen($extractedText ?? ''),
            ]);
        } catch (\Throwable $e) {
            Log::error('Resume text extraction failed', [
                'resume_id' => $resume->id,
                'error'     => $e->getMessage(),
            ]);

            $resume->update(['status' => 'failed']);
        }

        Log::info('[ResumeAI] Upload step 4: returning 201', [
            'resume_id' => $resume->id,
            'status'    => $resume->status,
        ]);

        return response()->json([
            'message' => $resume->status === 'processed'
                ? 'Resume uploaded and processed successfully'
                : 'Resume uploaded but text extraction failed',
            'resume'  => [
                'id'                => $resume->id,
                'original_filename' => $resume->original_filename,
                'file_type'         => $resume->file_type,
                'file_size'         => $resume->file_size,
                'status'            => $resume->status,
                'created_at'        => $resume->created_at,
            ],
        ], 201);
    }

    // ──────────────────────────────────────────────────────────────
    // GET /api/resumes  — List user's own resumes
    // ──────────────────────────────────────────────────────────────

    public function index(Request $request): JsonResponse
    {
        $resumes = $request->user()
            ->resumes()
            ->select(['id', 'original_filename', 'file_type', 'file_size', 'status', 'created_at'])
            ->latest()
            ->get();

        return response()->json(['resumes' => $resumes]);
    }

    // ──────────────────────────────────────────────────────────────
    // GET /api/resumes/{id}  — Show single resume (owner only)
    // ──────────────────────────────────────────────────────────────

    public function show(Request $request, int $id): JsonResponse
    {
        $resume = $this->findOwned($request, $id);

        return response()->json([
            'resume' => [
                'id'                => $resume->id,
                'original_filename' => $resume->original_filename,
                'file_type'         => $resume->file_type,
                'file_size'         => $resume->file_size,
                'status'            => $resume->status,
                'extracted_text'    => $resume->extracted_text,
                'created_at'        => $resume->created_at,
                'updated_at'        => $resume->updated_at,
            ],
        ]);
    }

    // ──────────────────────────────────────────────────────────────
    // GET /api/resumes/{id}/download  — Secure download (owner only)
    // ──────────────────────────────────────────────────────────────

    public function download(Request $request, int $id)
    {
        $resume = $this->findOwned($request, $id);

        if (! Storage::disk('local')->exists($resume->file_path)) {
            return response()->json([
                'message'   => 'Resume file not found on server.',
                'resume_id' => $resume->id,
                'file_path' => $resume->file_path,
            ], 404);
        }

        return Storage::disk('local')->download(
            $resume->file_path,
            $resume->original_filename,
            [
                'Content-Type' => $this->mimeType($resume->file_type),
            ]
        );
    }

    // ──────────────────────────────────────────────────────────────
    // DELETE /api/resumes/{id}  — Delete resume + file (owner only)
    // ──────────────────────────────────────────────────────────────

    public function destroy(Request $request, int $id): JsonResponse
    {
        $resume = $this->findOwned($request, $id);

        // Delete physical file from storage if it exists
        if (Storage::disk('local')->exists($resume->file_path)) {
            Storage::disk('local')->delete($resume->file_path);
        }

        // Delete database record
        $resume->delete();

        return response()->json(['message' => 'Resume deleted successfully']);
    }

    // ──────────────────────────────────────────────────────────────
    // Private helpers
    // ──────────────────────────────────────────────────────────────

    /**
     * Find a resume by ID that belongs to the authenticated user.
     * Returns 404 (not 403) if not owned — do not reveal existence.
     */
    private function findOwned(Request $request, int $id): Resume
    {
        $resume = Resume::find($id);

        if (! $resume || ! $resume->ownedBy($request->user()->id)) {
            abort(404, 'Resume not found.');
        }

        return $resume;
    }

    /**
     * Map file extension to MIME type for download headers.
     */
    private function mimeType(string $ext): string
    {
        return match ($ext) {
            'pdf'  => 'application/pdf',
            'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            default => 'application/octet-stream',
        };
    }
}
