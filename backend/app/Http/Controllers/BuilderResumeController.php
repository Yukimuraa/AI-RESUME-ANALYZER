<?php

namespace App\Http\Controllers;

use App\Models\BuilderResume;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BuilderResumeController extends Controller
{
    /**
     * List all built resumes for the authenticated user.
     * GET /api/builder-resumes
     */
    public function index(Request $request): JsonResponse
    {
        $resumes = $request->user()
            ->builderResumes()
            ->select(['id', 'user_id', 'title', 'template', 'status', 'created_at', 'updated_at'])
            ->latest()
            ->get();

        return response()->json([
            'resumes' => $resumes
        ]);
    }

    /**
     * Create a new builder resume.
     * POST /api/builder-resumes
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title'    => 'nullable|string|max:255',
            'template' => 'nullable|string|in:ats_classic,ats_modern,professional,minimal,harvard,executive,elegant,corporate,tech_developer,fresh_graduate,creative,academic,simple_professional',
        ]);

        $user = $request->user();

        // Default skeleton data
        $resume = BuilderResume::create([
            'user_id'       => $user->id,
            'title'         => $validated['title'] ?? 'Untitled Resume',
            'template'      => $validated['template'] ?? 'ats_classic',
            'status'        => 'draft',
            'personal_info' => [
                'first_name'         => $user->name ? explode(' ', $user->name)[0] : '',
                'last_name'          => $user->name && count(explode(' ', $user->name)) > 1 ? implode(' ', array_slice(explode(' ', $user->name), 1)) : '',
                'professional_title' => '',
                'email'              => $user->email ?? '',
                'phone'              => '',
                'address'            => '',
                'city'               => '',
                'country'            => '',
                'linkedin'           => '',
                'github'             => '',
                'portfolio'          => '',
            ],
            'summary'        => '',
            'skills'         => [],
            'experience'     => [],
            'education'      => [],
            'projects'       => [],
            'certifications' => [],
            'languages'      => [],
        ]);

        return response()->json([
            'message' => 'Resume created successfully.',
            'resume'  => $resume,
        ], 201);
    }

    /**
     * Get a single built resume.
     * GET /api/builder-resumes/{id}
     */
    public function show(Request $request, $id): JsonResponse
    {
        $resume = $this->findOwned($request, $id);

        return response()->json([
            'resume' => $resume
        ]);
    }

    /**
     * Update/Save a built resume.
     * PUT /api/builder-resumes/{id}
     */
    public function update(Request $request, $id): JsonResponse
    {
        $resume = $this->findOwned($request, $id);

        $validated = $request->validate([
            'title'          => 'sometimes|required|string|max:255',
            'template'       => 'sometimes|required|string|in:ats_classic,ats_modern,professional,minimal,harvard,executive,elegant,corporate,tech_developer,fresh_graduate,creative,academic,simple_professional',
            'status'         => 'sometimes|required|in:draft,completed',
            'personal_info'  => 'nullable|array',
            'summary'        => 'nullable|string',
            'skills'         => 'nullable|array',
            'experience'     => 'nullable|array',
            'education'      => 'nullable|array',
            'projects'       => 'nullable|array',
            'certifications' => 'nullable|array',
            'languages'      => 'nullable|array',
        ]);

        $resume->update($validated);

        return response()->json([
            'message' => 'Resume saved successfully.',
            'resume'  => $resume->fresh(),
        ]);
    }

    /**
     * Duplicate an existing built resume.
     * POST /api/builder-resumes/{id}/duplicate
     */
    public function duplicate(Request $request, $id): JsonResponse
    {
        $original = $this->findOwned($request, $id);

        $copy = $original->replicate();
        $copy->title = 'Copy of ' . $original->title;
        $copy->status = 'draft';
        $copy->created_at = now();
        $copy->updated_at = now();
        $copy->save();

        return response()->json([
            'message' => 'Resume duplicated successfully.',
            'resume'  => $copy,
        ], 201);
    }

    /**
     * Delete a built resume.
     * DELETE /api/builder-resumes/{id}
     */
    public function destroy(Request $request, $id): JsonResponse
    {
        $resume = $this->findOwned($request, $id);
        $resume->delete();

        return response()->json([
            'message' => 'Resume deleted successfully.'
        ]);
    }

    /**
     * Helper to find and verify ownership.
     */
    private function findOwned(Request $request, $id): BuilderResume
    {
        $numericId = (int) $id;
        $resume = BuilderResume::find($numericId);

        if (!$resume) {
            abort(404, 'Resume not found.');
        }

        if (!$resume->ownedBy($request->user()->id)) {
            abort(403, 'Unauthorized access to resume.');
        }

        return $resume;
    }
}
