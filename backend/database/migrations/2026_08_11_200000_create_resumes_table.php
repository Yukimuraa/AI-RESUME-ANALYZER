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
        Schema::create('resumes', function (Blueprint $table) {
            $table->id();

            // Ownership — cascade delete so resumes are removed when user is deleted
            $table->foreignId('user_id')
                  ->constrained('users')
                  ->cascadeOnDelete();

            // File metadata
            $table->string('original_filename');          // "John_Doe_Resume.pdf"
            $table->string('stored_filename');            // UUID-based, e.g. "uuid4.pdf"
            $table->string('file_path');                  // relative path in storage
            $table->string('file_type', 10);             // "pdf" | "docx"
            $table->unsignedBigInteger('file_size');     // bytes

            // Processing pipeline
            $table->enum('status', ['uploaded', 'processing', 'processed', 'failed'])
                  ->default('uploaded');

            // Extracted resume text (null until processed)
            $table->longText('extracted_text')->nullable();

            $table->timestamps();

            // Index for faster per-user lookups
            $table->index(['user_id', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('resumes');
    }
};
