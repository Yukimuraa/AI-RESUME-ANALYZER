<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Change status column to VARCHAR to support all processing & analysis statuses
        DB::statement("ALTER TABLE `resumes` MODIFY COLUMN `status` VARCHAR(30) NOT NULL DEFAULT 'uploaded'");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::statement("ALTER TABLE `resumes` MODIFY COLUMN `status` ENUM('uploaded', 'processing', 'processed', 'failed') NOT NULL DEFAULT 'uploaded'");
    }
};
