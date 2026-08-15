<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('resume_analyses', function (Blueprint $table) {
            $table->id();

            // Ownership & Relationships
            $table->foreignId('resume_id')
                  ->constrained('resumes')
                  ->cascadeOnDelete();

            $table->foreignId('user_id')
                  ->constrained('users')
                  ->cascadeOnDelete();

            // Scores
            $table->unsignedInteger('overall_score')->default(0);
            $table->unsignedInteger('ats_score')->default(0);

            // Summary & Level
            $table->text('professional_summary')->nullable();
            $table->string('career_level')->nullable();

            // Skills (JSON)
            $table->json('skills')->nullable();
            $table->json('technical_skills')->nullable();
            $table->json('soft_skills')->nullable();

            // Detailed Evaluations
            $table->text('experience_analysis')->nullable();
            $table->text('education_analysis')->nullable();

            // Analysis Highlights (JSON)
            $table->json('strengths')->nullable();
            $table->json('weaknesses')->nullable();
            $table->json('keywords')->nullable();
            $table->json('missing_keywords')->nullable();
            $table->json('recommendations')->nullable();

            // Raw response for debugging / audit
            $table->longText('raw_ai_response')->nullable();

            $table->timestamps();

            // Indexes
            $table->index(['resume_id']);
            $table->index(['user_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('resume_analyses');
    }
};
