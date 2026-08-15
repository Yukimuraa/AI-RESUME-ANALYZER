<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ResumeAnalysis extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'resume_id',
        'user_id',
        'overall_score',
        'ats_score',
        'professional_summary',
        'career_level',
        'skills',
        'technical_skills',
        'soft_skills',
        'experience_analysis',
        'education_analysis',
        'strengths',
        'weaknesses',
        'keywords',
        'missing_keywords',
        'recommendations',
        'raw_ai_response',
    ];

    /**
     * Cast attributes to native types.
     */
    protected $casts = [
        'overall_score'    => 'integer',
        'ats_score'        => 'integer',
        'skills'           => 'array',
        'technical_skills' => 'array',
        'soft_skills'      => 'array',
        'strengths'        => 'array',
        'weaknesses'       => 'array',
        'keywords'         => 'array',
        'missing_keywords' => 'array',
        'recommendations'  => 'array',
    ];

    /**
     * Attributes hidden from JSON responses by default.
     */
    protected $hidden = [
        'raw_ai_response',
    ];

    /**
     * Relationship: Analysis belongs to a Resume.
     */
    public function resume(): BelongsTo
    {
        return $this->belongsTo(Resume::class);
    }

    /**
     * Relationship: Analysis belongs to a User.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
