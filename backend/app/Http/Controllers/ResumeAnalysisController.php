<?php

namespace App\Http\Controllers;

use App\Models\Resume;
use App\Models\ResumeAnalysis;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ResumeAnalysisController extends Controller
{
    /**
     * Trigger AI Analysis for a resume.
     * POST /api/resumes/{resume}/analyze
     */
    public function analyze(Request $request, Resume $resume): JsonResponse
    {
        $user = $request->user();

        // 1. Verify ownership
        if (!$resume->ownedBy($user->id)) {
            return response()->json(['message' => 'Unauthorized access to resume.'], 403);
        }

        // 2. Check if extracted text exists
        if (empty(trim($resume->extracted_text ?? ''))) {
            return response()->json([
                'message' => 'Resume text is missing or has not been extracted yet. Please upload a valid document.'
            ], 422);
        }

        // 3. Mark status as analyzing
        $resume->update(['status' => 'analyzing']);
        Log::info('[ResumeAI] Starting AI analysis', [
            'resume_id' => $resume->id,
            'user_id'   => $user->id,
        ]);

        // 4. Call FastAPI service
        $aiServiceUrl = config('services.ai_service.url', 'http://127.0.0.1:8001') . '/api/analyze-resume';

        try {
            $response = Http::timeout(90)->post($aiServiceUrl, [
                'resume_id'   => $resume->id,
                'resume_text' => $resume->extracted_text,
            ]);

            if (!$response->successful()) {
                $errorData = $response->json();
                $errorMsg  = $errorData['detail']['message'] ?? $errorData['message'] ?? 'AI service returned an error.';

                Log::error('[ResumeAI] FastAPI analysis failed', [
                    'resume_id' => $resume->id,
                    'status'    => $response->status(),
                    'error'     => $errorMsg,
                ]);

                $resume->update(['status' => 'failed']);

                return response()->json([
                    'message' => $errorMsg,
                ], $response->status() >= 400 && $response->status() < 500 ? $response->status() : 503);
            }

            $aiData = $response->json();

            // 5. Save or update analysis
            $analysis = ResumeAnalysis::updateOrCreate(
                ['resume_id' => $resume->id],
                [
                    'user_id'              => $user->id,
                    'overall_score'        => $aiData['overall_score'] ?? 0,
                    'ats_score'            => $aiData['ats_score'] ?? 0,
                    'professional_summary' => $aiData['professional_summary'] ?? '',
                    'career_level'         => $aiData['career_level'] ?? '',
                    'skills'               => $aiData['skills'] ?? [],
                    'technical_skills'     => $aiData['technical_skills'] ?? [],
                    'soft_skills'          => $aiData['soft_skills'] ?? [],
                    'experience_analysis'  => $aiData['experience_analysis'] ?? '',
                    'education_analysis'   => $aiData['education_analysis'] ?? '',
                    'strengths'            => $aiData['strengths'] ?? [],
                    'weaknesses'           => $aiData['weaknesses'] ?? [],
                    'keywords'             => $aiData['keywords'] ?? [],
                    'missing_keywords'     => $aiData['missing_keywords'] ?? [],
                    'recommendations'      => $aiData['recommendations'] ?? [],
                    'raw_ai_response'      => $aiData['raw_ai_response'] ?? null,
                ]
            );

            // 6. Update status to analyzed
            $resume->update(['status' => 'analyzed']);

            Log::info('[ResumeAI] AI analysis completed and saved', [
                'resume_id'   => $resume->id,
                'analysis_id' => $analysis->id,
                'ats_score'   => $analysis->ats_score,
            ]);

            return response()->json([
                'message'  => 'Resume analysis completed successfully.',
                'analysis' => $analysis,
            ], 200);

        } catch (\Throwable $e) {
            Log::error('[ResumeAI] Exception during AI analysis call', [
                'resume_id' => $resume->id,
                'error'     => $e->getMessage(),
            ]);

            $resume->update(['status' => 'failed']);

            return response()->json([
                'message' => 'AI analysis service is temporarily unavailable. Please try again later.'
            ], 503);
        }
    }

    /**
     * Get stored AI Analysis for a resume.
     * GET /api/resumes/{resume}/analysis
     */
    public function show(Request $request, Resume $resume): JsonResponse
    {
        $user = $request->user();

        // Verify ownership
        if (!$resume->ownedBy($user->id)) {
            return response()->json(['message' => 'Unauthorized access to resume.'], 403);
        }

        $analysis = $resume->analysis;

        if (!$analysis) {
            return response()->json([
                'message' => 'No analysis found for this resume.'
            ], 404);
        }

        return response()->json([
            'analysis' => $analysis,
            'resume'   => [
                'id'                => $resume->id,
                'original_filename' => $resume->original_filename,
                'status'            => $resume->status,
                'created_at'        => $resume->created_at,
            ]
        ]);
    }
}
