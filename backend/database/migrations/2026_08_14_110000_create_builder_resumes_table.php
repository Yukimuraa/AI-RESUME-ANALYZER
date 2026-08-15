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
        Schema::create('builder_resumes', function (Blueprint $table) {
            $table->id();

            // Ownership
            $table->foreignId('user_id')
                  ->constrained('users')
                  ->cascadeOnDelete();

            // Metadata
            $table->string('title')->default('Untitled Resume');
            $table->string('template', 50)->default('ats_classic');
            $table->enum('status', ['draft', 'completed'])->default('draft');

            // Structured Content Sections (JSON)
            $table->json('personal_info')->nullable();
            $table->text('summary')->nullable();
            $table->json('skills')->nullable();
            $table->json('experience')->nullable();
            $table->json('education')->nullable();
            $table->json('projects')->nullable();
            $table->json('certifications')->nullable();
            $table->json('languages')->nullable();

            $table->timestamps();

            // Indexes for fast per-user lookups
            $table->index(['user_id', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('builder_resumes');
    }
};
