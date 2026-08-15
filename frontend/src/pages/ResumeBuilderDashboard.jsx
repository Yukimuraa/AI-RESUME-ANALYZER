import React, { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import builderResumeService from '../services/builderResumeService'
import { TEMPLATES } from '../components/templates/TemplateRenderer'

export default function ResumeBuilderDashboard() {
  const navigate = useNavigate()
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [duplicatingId, setDuplicatingId] = useState(null)

  const fetchResumes = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const list = await builderResumeService.getResumes()
      setResumes(Array.isArray(list) ? list : [])
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load resumes.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchResumes()
  }, [fetchResumes])

  const handleDuplicate = async (id) => {
    setDuplicatingId(id)
    try {
      await builderResumeService.duplicateResume(id)
      await fetchResumes()
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Failed to duplicate resume.')
    } finally {
      setDuplicatingId(null)
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await builderResumeService.deleteResume(deleteTarget.id)
      setDeleteTarget(null)
      await fetchResumes()
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Failed to delete resume.')
    } finally {
      setDeleting(false)
    }
  }

  const getTemplateName = (key) => {
    const found = TEMPLATES.find((t) => t.id === key)
    return found ? found.name : 'ATS Classic'
  }

  return (
    <div className="builder-dashboard-page">
      {/* Dashboard Header */}
      <div className="builder-dashboard-header">
        <div className="dashboard-title-wrap">
          <h1 className="builder-dashboard-title">ATS Resume Builder</h1>
          <p className="builder-dashboard-sub">
            Create, customize, and manage your ATS-friendly resumes with live preview and instant template switching.
          </p>
        </div>
        <Link to="/resume-builder/templates" className="btn btn-primary btn-lg create-resume-btn">
          <span>+</span> Create New Resume
        </Link>
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="list-loading">
          <div className="route-spinner" />
          <span>Loading your resumes…</span>
        </div>
      ) : error ? (
        <div className="alert alert-error">{error}</div>
      ) : resumes.length === 0 ? (
        <div className="builder-empty-state">
          <div className="builder-empty-icon">📄</div>
          <h3>No resumes yet</h3>
          <p>Create your first ATS-friendly resume to get started.</p>
          <Link to="/resume-builder/templates" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>
            + Create New Resume
          </Link>
        </div>
      ) : (
        <div className="builder-cards-grid">
          {resumes.map((r) => (
            <div key={r.id} className="builder-resume-card">
              {/* Card Top: Icon & Title */}
              <div className="card-top-row">
                <div className="card-doc-icon">📄</div>
                <div className="card-header-text">
                  <h3 className="resume-card-title" title={r.title || 'Untitled Resume'}>
                    {r.title || 'Untitled Resume'}
                  </h3>
                  <span className="card-update-time">
                    Updated {new Date(r.updated_at || r.created_at).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              {/* Card Meta Badges */}
              <div className="card-badges-row">
                <span className="resume-template-tag">
                  {getTemplateName(r.template)}
                </span>
                <span className={`resume-status-tag ${r.status === 'completed' ? 'status-completed' : 'status-draft'}`}>
                  {r.status === 'completed' ? '● Published' : '○ Draft'}
                </span>
              </div>

              <div className="card-divider" />

              {/* Card Actions */}
              <div className="card-actions-row">
                <Link to={`/resume-builder/${r.id}`} className="btn btn-primary btn-sm card-btn-edit">
                  ✏️ Edit
                </Link>
                <Link to={`/resume-builder/${r.id}?tab=preview`} className="btn btn-secondary btn-sm card-btn-preview">
                  👁️ Preview
                </Link>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm card-btn-duplicate"
                  onClick={() => handleDuplicate(r.id)}
                  disabled={duplicatingId === r.id}
                  title="Duplicate this resume"
                >
                  {duplicatingId === r.id ? <><span className="btn-spinner" /> …</> : '📋 Duplicate'}
                </button>
                <button
                  type="button"
                  className="btn btn-danger-outline btn-sm card-btn-delete"
                  onClick={() => setDeleteTarget(r)}
                  title="Delete resume"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">🗑️</div>
            <h3 className="modal-title">Delete Resume?</h3>
            <p className="modal-body">
              Are you sure you want to delete <strong>{deleteTarget.title}</strong>?<br />
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setDeleteTarget(null)} disabled={deleting}>
                Cancel
              </button>
              <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
                {deleting ? <><span className="btn-spinner" /> Deleting…</> : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
