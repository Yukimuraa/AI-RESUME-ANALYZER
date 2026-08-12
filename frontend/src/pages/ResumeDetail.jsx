import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import resumeService from '../services/resumeService'

function ResumeDetail() {
  const { id }     = useParams()
  const navigate   = useNavigate()

  const [resume, setResume]     = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [downloading, setDownloading] = useState(false)
  const [deleting, setDeleting]       = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  useEffect(() => {
    const fetchResume = async () => {
      setLoading(true)
      try {
        const data = await resumeService.getResume(id)
        setResume(data)
      } catch (err) {
        const status = err.response?.status
        if (status === 404) {
          setError('Resume not found.')
        } else if (status === 401) {
          setError('Your session has expired. Please log in again.')
        } else {
          setError('Failed to load resume details.')
        }
      } finally {
        setLoading(false)
      }
    }
    fetchResume()
  }, [id])

  const handleDownload = async () => {
    setDownloading(true)
    try {
      await resumeService.downloadResume(resume.id, resume.original_filename)
    } catch (err) {
      alert(err.message || 'Download failed. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await resumeService.deleteResume(resume.id)
      navigate('/resumes', { replace: true })
    } catch {
      alert('Delete failed. Please try again.')
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="route-loading">
        <div className="route-spinner" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="resumes-page">
        <div className="alert alert-error" style={{ maxWidth: 600 }}>{error}</div>
        <Link to="/resumes" className="btn btn-ghost" style={{ marginTop: '1rem' }}>
          ← Back to Resumes
        </Link>
      </div>
    )
  }

  const statusMap = {
    processed:  { cls: 'badge-success', label: 'Processed' },
    processing: { cls: 'badge-info',    label: 'Processing' },
    uploaded:   { cls: 'badge-info',    label: 'Uploaded' },
    failed:     { cls: 'badge-error',   label: 'Failed' },
  }
  const { cls, label } = statusMap[resume.status] || { cls: 'badge-info', label: resume.status }

  return (
    <div className="resumes-page">
      {/* Breadcrumb */}
      <Link to="/resumes" className="breadcrumb-link">← My Resumes</Link>

      {/* Header card */}
      <div className="detail-header-card">
        <div className="detail-file-icon">
          {resume.file_type === 'pdf' ? '📄' : '📝'}
        </div>
        <div className="detail-meta">
          <h1 className="detail-filename">{resume.original_filename}</h1>
          <div className="detail-chips">
            <span className="resume-type-tag">{resume.file_type.toUpperCase()}</span>
            <span className="detail-chip">{resumeService.formatFileSize(resume.file_size)}</span>
            <span className={`badge ${cls}`}>{label}</span>
            <span className="detail-chip">
              {new Date(resume.created_at).toLocaleDateString('en-US', {
                year: 'numeric', month: 'long', day: 'numeric',
              })}
            </span>
          </div>
        </div>
        <div className="detail-actions">
          <button
            className="btn btn-secondary"
            onClick={handleDownload}
            disabled={downloading}
            id="detail-download-btn"
          >
            {downloading ? <><span className="btn-spinner" /> Downloading…</> : '⬇️ Download'}
          </button>
          <button
            className="btn btn-danger"
            onClick={() => setShowDeleteConfirm(true)}
            id="detail-delete-btn"
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      {/* Extracted text panel */}
      <div className="detail-text-panel">
        <div className="detail-text-header">
          <h2 className="detail-text-title">Extracted Resume Text</h2>
          <p className="detail-text-sub">
            Raw text extracted from your resume document — ready for AI analysis.
          </p>
        </div>

        {resume.extracted_text ? (
          <pre className="extracted-text-box">
            {resume.extracted_text}
          </pre>
        ) : resume.status === 'failed' ? (
          <div className="alert alert-error">
            Text extraction failed for this resume. Try deleting it and uploading again.
          </div>
        ) : (
          <div className="alert" style={{ background: 'rgba(79,142,247,0.08)', border: '1px solid rgba(79,142,247,0.3)', color: '#93c5fd' }}>
            ⚙️ Resume text extraction is still processing…
          </div>
        )}
      </div>

      {/* AI Analysis placeholder */}
      <div className="stage4-placeholder">
        <div className="stage4-icon">🤖</div>
        <div>
          <strong>AI Analysis — Coming in Stage 4</strong>
          <p>Your resume text is ready. Stage 4 will add skill extraction, ATS scoring, and job matching.</p>
        </div>
      </div>

      {/* Delete confirmation */}
      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => !deleting && setShowDeleteConfirm(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">🗑️</div>
            <h3 className="modal-title">Delete Resume?</h3>
            <p className="modal-body">
              Are you sure you want to permanently delete{' '}
              <strong>{resume.original_filename}</strong>?
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-ghost"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={handleDelete}
                disabled={deleting}
                id="detail-confirm-delete-btn"
              >
                {deleting ? <><span className="btn-spinner" /> Deleting…</> : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ResumeDetail
