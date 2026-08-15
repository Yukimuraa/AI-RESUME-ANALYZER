<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BuilderResume extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'template',
        'status',
        'personal_info',
        'summary',
        'skills',
        'experience',
        'education',
        'projects',
        'certifications',
        'languages',
    ];

    protected $casts = [
        'personal_info'  => 'array',
        'skills'         => 'array',
        'experience'     => 'array',
        'education'      => 'array',
        'projects'       => 'array',
        'certifications' => 'array',
        'languages'      => 'array',
    ];

    /**
     * A built resume belongs to a user.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Helper to verify ownership.
     */
    public function ownedBy(int $userId): bool
    {
        return $this->user_id === $userId;
    }
}
