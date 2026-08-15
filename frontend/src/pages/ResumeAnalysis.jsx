import { useState, useEffect, useCallback } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import resumeService from '../services/resumeService'

function ScoreCircle({ score, label, subtitle }) {
  const percentage = Math.max(0, Math.min(100, score || 0))
  let strokeColor = '#10b981' // Green
  if (percentage < 50) strokeColor = '#ef4444' // Red
  else if (percentage < 75) strokeColor = '#f59e0b' // Yellow

  return (
    <div className="score-card">
      <div className="score-circle-container">
        <svg className="score-circle" viewBox="0 0 36 36">
          <path
            className="circle-bg"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className="circle-fill"
            strokeDasharray={`${percentage}, 100`}
            stroke={strokeColor}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <div className="score-number">
          <span className="score-value">{percentage}</span>
          <span className="score-max">/100</span>
        </div>
      </div>
      <div className="score-info">
        <h4 className="score-label">{label}</h4>
        <p className="score-subtitle">{subtitle}</p>
      </div>
    </div>
  )
}

function ResumeAnalysis() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [analysis, setAnalysis] = useState(null)
  const [resume, setResume]     = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [reanalyzing, setReanalyzing] = useState(false)

  const fetchAnalysis = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await resumeService.getResumeAnalysis(id)
      setAnalysis(data.analysis)
      setResume(data.resume)
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to load resume analysis.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchAnalysis()
  }, [fetchAnalysis])

  const handleReanalyze = async () => {
    if (!window.confirm('Re-analyze this resume with AI? This will generate a fresh evaluation.')) return
    setReanalyzing(true)
    try {
      const data = await resumeService.analyzeResume(id)
      setAnalysis(data.analysis)
      fetchAnalysis()
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Re-analysis failed. Please try again.')
    } finally {
      setReanalyzing(false)
    }
  }

  if (loading) {
    return (
      <div className="analysis-page-container">
        <div className="route-spinner" />
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
          Loading AI Resume Evaluation…
        </p>
      </div>
    )
  }

  if (error || !analysis) {
    return (
      <div className="analysis-page-container">
        <div className="alert alert-error" style={{ maxWidth: '600px', width: '100%' }}>
          <h3>⚠ Analysis Not Available</h3>
          <p>{error || 'No analysis data found for this resume.'}</p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
            <Link to="/resumes" className="btn btn-secondary btn-sm">
              ← Back to Resumes
            </Link>
            <button className="btn btn-primary btn-sm" onClick={handleReanalyze} disabled={reanalyzing}>
              {reanalyzing ? 'Analyzing…' : '✨ Run AI Analysis'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="analysis-page-container">
      {/* Top Header / Navigation */}
      <div className="analysis-nav">
        <Link to="/resumes" className="btn btn-ghost btn-sm">
          ← Back to Resumes
        </Link>
        <button
          className="btn btn-secondary btn-sm"
          onClick={handleReanalyze}
          disabled={reanalyzing}
          title="Run fresh AI analysis"
        >
          {reanalyzing ? <><span className="btn-spinner" /> Re-analyzing…</> : '🔄 Re-analyze Resume'}
        </button>
      </div>

      {/* Title & Metadata */}
      <div className="analysis-header-card">
        <div className="analysis-header-title-row">
          <div>
            <h1 className="analysis-title">✨ AI Resume Analysis</h1>
            <p className="analysis-filename">
              📄 {resume?.original_filename || 'Resume Document'}
            </p>
          </div>
          <span className="badge badge-success">Analyzed</span>
        </div>
      </div>

      {/* Scores Grid */}
      <div className="scores-grid">
        <ScoreCircle
          score={analysis.ats_score}
          label="Estimated ATS Compatibility"
          subtitle="Structural & keyword readability"
        />
        <ScoreCircle
          score={analysis.overall_score}
          label="Overall Resume Score"
          subtitle="Objective profile impact rating"
        />
        <div className="score-card level-card">
          <div className="level-icon">🎯</div>
          <div className="score-info">
            <h4 className="score-label">Career Level</h4>
            <span className="career-level-badge">
              {analysis.career_level || 'Professional'}
            </span>
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {analysis.professional_summary && (
        <div className="analysis-section-card">
          <h3 className="section-title">📝 Professional Summary</h3>
          <p className="summary-text">{analysis.professional_summary}</p>
        </div>
      )}

      {/* Skills breakdown */}
      <div className="analysis-section-card">
        <h3 className="section-title">🛠️ Skills Overview</h3>
        <div className="skills-group">
          <h4>Technical / Domain Skills</h4>
          <div className="tags-row">
            {analysis.technical_skills && analysis.technical_skills.length > 0 ? (
              analysis.technical_skills.map((skill, idx) => (
                <span key={idx} className="tag tag-tech">{skill}</span>
              ))
            ) : (
              <span className="empty-text">No technical skills detected</span>
            )}
          </div>
        </div>

        <div className="skills-group" style={{ marginTop: '1.25rem' }}>
          <h4>Soft Skills</h4>
          <div className="tags-row">
            {analysis.soft_skills && analysis.soft_skills.length > 0 ? (
              analysis.soft_skills.map((skill, idx) => (
                <span key={idx} className="tag tag-soft">{skill}</span>
              ))
            ) : (
              <span className="empty-text">No soft skills detected</span>
            )}
          </div>
        </div>
      </div>

      {/* Experience & Education Analysis */}
      <div className="grid-2col">
        <div className="analysis-section-card">
          <h3 className="section-title">💼 Experience Analysis</h3>
          <p className="analysis-body-text">
            {analysis.experience_analysis || 'Experience evaluation completed.'}
          </p>
        </div>
        <div className="analysis-section-card">
          <h3 className="section-title">🎓 Education Analysis</h3>
          <p className="analysis-body-text">
            {analysis.education_analysis || 'Education evaluation completed.'}
          </p>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid-2col">
        <div className="analysis-section-card strengths-card">
          <h3 className="section-title title-success">✓ Key Strengths</h3>
          <ul className="analysis-list">
            {analysis.strengths && analysis.strengths.length > 0 ? (
              analysis.strengths.map((item, idx) => (
                <li key={idx} className="list-item-success">
                  <span className="icon">✓</span>
                  <span>{item}</span>
                </li>
              ))
            ) : (
              <li className="empty-text">No specific strengths listed</li>
            )}
          </ul>
        </div>

        <div className="analysis-section-card weaknesses-card">
          <h3 className="section-title title-warning">⚠ Areas for Improvement</h3>
          <ul className="analysis-list">
            {analysis.weaknesses && analysis.weaknesses.length > 0 ? (
              analysis.weaknesses.map((item, idx) => (
                <li key={idx} className="list-item-warning">
                  <span className="icon">⚠</span>
                  <span>{item}</span>
                </li>
              ))
            ) : (
              <li className="empty-text">No critical weaknesses detected</li>
            )}
          </ul>
        </div>
      </div>

      {/* Keywords & Missing/Recommended Keywords */}
      <div className="analysis-section-card">
        <h3 className="section-title">🔑 Keywords &amp; Optimization</h3>
        <div className="skills-group">
          <h4>Identified Resume Keywords</h4>
          <div className="tags-row">
            {analysis.keywords && analysis.keywords.length > 0 ? (
              analysis.keywords.map((kw, idx) => (
                <span key={idx} className="tag tag-keyword">{kw}</span>
              ))
            ) : (
              <span className="empty-text">No keywords extracted</span>
            )}
          </div>
        </div>

        <div className="skills-group" style={{ marginTop: '1.25rem' }}>
          <h4>Recommended Keywords</h4>
          <div className="tags-row">
            {analysis.missing_keywords && analysis.missing_keywords.length > 0 ? (
              analysis.missing_keywords.map((kw, idx) => (
                <span key={idx} className="tag tag-recommended">+ {kw}</span>
              ))
            ) : (
              <span className="empty-text">No missing keywords identified</span>
            )}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="analysis-section-card recommendations-card">
        <h3 className="section-title">💡 Actionable Recommendations</h3>
        <ol className="recommendations-list">
          {analysis.recommendations && analysis.recommendations.length > 0 ? (
            analysis.recommendations.map((rec, idx) => (
              <li key={idx} className="recommendation-item">
                <span className="rec-number">{idx + 1}</span>
                <span className="rec-text">{rec}</span>
              </li>
            ))
          ) : (
            <p className="empty-text">No specific recommendations at this time.</p>
          )}
        </ol>
      </div>
    </div>
  )
}

export default ResumeAnalysis
