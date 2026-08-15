<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Resume extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'user_id',
        'original_filename',
        'stored_filename',
        'file_path',
        'file_type',
        'file_size',
        'status',
        'extracted_text',
    ];

    /**
     * Cast attributes to native types.
     */
    protected $casts = [
        'file_size' => 'integer',
    ];

    /**
     * The attributes that should be hidden from serialization.
     */
    protected $hidden = [
        'file_path',       // Never expose storage paths to frontend
        'stored_filename', // Never expose internal storage names
    ];

    /**
     * A resume belongs to a user.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * A resume has one AI analysis result.
     */
    public function analysis()
    {
        return $this->hasOne(ResumeAnalysis::class);
    }

    /**
     * Helper: does this resume belong to the given user?
     */
    public function ownedBy(int $userId): bool
    {
        return $this->user_id === $userId;
    }
}
