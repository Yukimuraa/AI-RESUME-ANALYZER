<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\ResumeController;
use App\Http\Controllers\ResumeAnalysisController;
use App\Http\Controllers\BuilderResumeController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — ResumeAI
|--------------------------------------------------------------------------
*/

// ── Stage 1: Health checks (public) ──────────────────────────────────────

Route::get('/health', function () {
    return response()->json([
        'status'  => 'success',
        'message' => 'ResumeAI Laravel API is running',
    ]);
});

Route::get('/ai-health', function () {
    $aiServiceUrl = env('AI_SERVICE_URL', 'http://127.0.0.1:8001');
    try {
        $response = Http::timeout(5)->get("{$aiServiceUrl}/health");
        return response()->json($response->json(), $response->status());
    } catch (\Exception $e) {
        return response()->json([
            'status'  => 'error',
            'message' => 'Unable to connect to AI Service: ' . $e->getMessage(),
        ], 503);
    }
});

// ── Stage 2: Authentication (public) ─────────────────────────────────────

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login'])->name('login');

// ── Protected routes ─────────────────────────────────────────────────────

Route::middleware('auth:sanctum')->group(function () {

    // Stage 2 — Auth
    Route::get('/user',      [AuthController::class, 'me']);
    Route::post('/logout',   [AuthController::class, 'logout']);
    Route::get('/auth-test', [AuthController::class, 'authTest']);

    // Stage 3 — Resumes (Uploaded documents)
    Route::get('/resumes',               [ResumeController::class, 'index']);
    Route::post('/resumes',              [ResumeController::class, 'upload']);
    Route::get('/resumes/{id}',          [ResumeController::class, 'show']);
    Route::get('/resumes/{id}/download', [ResumeController::class, 'download']);
    Route::delete('/resumes/{id}',       [ResumeController::class, 'destroy']);

    // Stage 4 — AI Resume Analysis
    Route::post('/resumes/{resume}/analyze',  [ResumeAnalysisController::class, 'analyze']);
    Route::get('/resumes/{resume}/analysis', [ResumeAnalysisController::class, 'show']);

    // ATS Resume Builder & Templates
    Route::get('/builder-resumes',                 [BuilderResumeController::class, 'index']);
    Route::post('/builder-resumes',                [BuilderResumeController::class, 'store']);
    Route::get('/builder-resumes/{id}',            [BuilderResumeController::class, 'show']);
    Route::put('/builder-resumes/{id}',            [BuilderResumeController::class, 'update']);
    Route::post('/builder-resumes/{id}/duplicate', [BuilderResumeController::class, 'duplicate']);
    Route::delete('/builder-resumes/{id}',         [BuilderResumeController::class, 'destroy']);
});
