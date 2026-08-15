import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import resumeService from '../services/resumeService'

// ── Helpers ────────────────────────────────────────────────────

const MAX_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB
const ALLOWED_TYPES  = ['application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
const ALLOWED_EXTS   = ['.pdf', '.docx']

function StatusBadge({ status }) {
  const map = {
    analyzed:   { cls: 'badge-success', label: 'Analyzed' },
    processed:  { cls: 'badge-success', label: 'Processed' },
    analyzing:  { cls: 'badge-warning', label: 'Analyzing…' },
    processing: { cls: 'badge-info',    label: 'Processing…' },
    uploaded:   { cls: 'badge-info',    label: 'Uploaded' },
    failed:     { cls: 'badge-error',   label: 'Failed' },
  }
  const { cls, label } = map[status] || { cls: 'badge-info', label: status }
  return <span className={`badge ${cls}`}>{label}</span>
}

function formatSize(bytes) {
  return resumeService.formatFileSize(bytes)
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

// ── Delete confirmation modal ───────────────────────────────────

function DeleteModal({ resume, onConfirm, onCancel, deleting }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">🗑️</div>
        <h3 className="modal-title">Delete Resume?</h3>
        <p className="modal-body">
          Are you sure you want to delete{' '}
          <strong>{resume.original_filename}</strong>?<br />
          This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel} disabled={deleting}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={deleting} id="confirm-delete-btn">
            {deleting ? <><span className="btn-spinner" /> Deleting…</> : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main Page ───────────────────────────────────────────────────

function Resumes() {
  const navigate = useNavigate()

  // Resume list
  const [resumes, setResumes]         = useState([])
  const [listLoading, setListLoading] = useState(true)
  const [listError, setListError]     = useState('')

  // Upload state
  const [dragOver, setDragOver]             = useState(false)
  const [selectedFile, setSelectedFile]     = useState(null)
  const [fileError, setFileError]           = useState('')
  const [uploadStatus, setUploadStatus]     = useState('idle') // idle | uploading | processing | done | failed
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadMsg, setUploadMsg]           = useState('')
  const fileInputRef = useRef(null)

  // Delete modal
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting]         = useState(false)

  // Download & Analyze state
  const [downloadingId, setDownloadingId] = useState(null)
  const [analyzingId, setAnalyzingId]     = useState(null)

  // Fetch resumes on mount
  const fetchResumes = useCallback(async () => {
    setListLoading(true)
    setListError('')
    try {
      const data = await resumeService.getResumes()
      setResumes(Array.isArray(data) ? data : [])
    } catch (err) {
      const status = err.response?.status
      if (status === 401) {
        setListError('Session expired. Please log in again.')
      } else if (status === 403) {
        setListError('You do not have permission to view resumes.')
      } else if (status) {
        setListError(`Failed to load resumes (HTTP ${status}). Please try again.`)
      } else {
        setListError(`Failed to load resumes: ${err.message || 'Network error'}.`)
      }
    } finally {
      setListLoading(false)
    }
  }, [])

  useEffect(() => { fetchResumes() }, [fetchResumes])

  // ── Analyze action ───────────────────────────────────────────

  const handleAnalyze = async (resumeId) => {
    setAnalyzingId(resumeId)
    try {
      await resumeService.analyzeResume(resumeId)
      navigate(`/resumes/${resumeId}/analysis`)
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'AI analysis failed. Please try again.'
      alert(`Analysis Error: ${msg}`)
      await fetchResumes()
    } finally {
      setAnalyzingId(null)
    }
  }

  // ── File validation ──────────────────────────────────────────

  const validateFile = (file) => {
    if (!file) return 'Please select a file.'
    const ext = '.' + file.name.split('.').pop().toLowerCase()
    if (!ALLOWED_EXTS.includes(ext)) return 'Only PDF and DOCX files are accepted.'
    if (!ALLOWED_TYPES.includes(file.type) && file.type !== '') {
      // type may be empty on some systems — trust extension in that case
      if (!ALLOWED_EXTS.includes(ext)) return 'Only PDF and DOCX files are accepted.'
    }
    if (file.size > MAX_SIZE_BYTES) return 'File must not exceed 10 MB.'
    return null
  }

  const handleFileSelect = (file) => {
    setFileError('')
    setUploadStatus('idle')
    setUploadMsg('')
    const error = validateFile(file)
    if (error) { setFileError(error); setSelectedFile(null); return }
    setSelectedFile(file)
  }

  // ── Drag & Drop ──────────────────────────────────────────────

  const onDragOver  = (e) => { e.preventDefault(); setDragOver(true) }
  const onDragLeave = () => setDragOver(false)
  const onDrop      = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }

  // ── Upload ───────────────────────────────────────────────────

  const handleUpload = async () => {
    if (!selectedFile) return

    setUploadStatus('uploading')
    setUploadProgress(0)
    setUploadMsg('')
    setFileError('')

    try {
      await resumeService.uploadResume(selectedFile, (pct) => {
        setUploadProgress(pct)
        if (pct === 100) setUploadStatus('processing')
      })

      setUploadStatus('done')
      setUploadMsg('Resume uploaded and processed successfully!')
      setSelectedFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ''

      // Always fetch latest list from database after upload
      await fetchResumes()
    } catch (err) {
      setUploadStatus('failed')
      const status = err.response?.status
      const responseMsg = err.response?.data?.message
      const fieldError  = err.response?.data?.errors?.resume?.[0]

      if (status === 422) {
        setFileError(fieldError || responseMsg || 'Upload failed: HTTP 422 (Validation Error)')
        setUploadMsg('Upload failed: HTTP 422 (Validation Error)')
      } else if (status) {
        setUploadMsg(`Upload failed: HTTP ${status}${responseMsg ? ` - ${responseMsg}` : ''}`)
      } else {
        setUploadMsg(`Upload failed: ${err.message || 'Network error'}`)
      }
    }
  }

  // ── Download ─────────────────────────────────────────────────

  const handleDownload = async (resume) => {
    setDownloadingId(resume.id)
    try {
      await resumeService.downloadResume(resume.id, resume.original_filename)
    } catch (err) {
      alert(err.message || 'Download failed. Please try again.')
    } finally {
      setDownloadingId(null)
    }
  }

  // ── Delete ───────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await resumeService.deleteResume(deleteTarget.id)
      setResumes((prev) => prev.filter((r) => r.id !== deleteTarget.id))
      setDeleteTarget(null)
    } catch {
      alert('Delete failed. Please try again.')
    } finally {
      setDeleting(false)
    }
  }

  // ── Upload status display ────────────────────────────────────

  const uploadStatusMap = {
    uploading:  { icon: '⬆️', text: `Uploading… ${uploadProgress}%`, cls: 'info' },
    processing: { icon: '⚙️', text: 'Processing resume…',            cls: 'info' },
    done:       { icon: '✅', text: uploadMsg,                        cls: 'success' },
    failed:     { icon: '❌', text: uploadMsg || 'Upload failed.',    cls: 'error' },
  }

  return (
    <div className="resumes-page">
      {/* Page header */}
      <div className="resumes-header">
        <h1 className="resumes-title">My Resumes</h1>
        <p className="resumes-subtitle">
          Upload and manage your resumes for AI-powered analysis.
        </p>
      </div>

      {/* ── Upload area ── */}
      <div className="upload-section">
        <div
          className={`upload-area ${dragOver ? 'drag-over' : ''} ${selectedFile ? 'has-file' : ''}`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => !selectedFile && fileInputRef.current?.click()}
          id="upload-dropzone"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx"
            className="upload-input-hidden"
            onChange={(e) => handleFileSelect(e.target.files[0])}
          />

          {selectedFile ? (
            <div className="file-preview">
              <div className="file-preview-icon">
                {selectedFile.name.endsWith('.pdf') ? '📄' : '📝'}
              </div>
              <div className="file-preview-info">
                <strong className="file-preview-name">{selectedFile.name}</strong>
                <span className="file-preview-meta">
                  {formatSize(selectedFile.size)} · {selectedFile.name.split('.').pop().toUpperCase()}
                </span>
              </div>
              <button
                className="file-preview-remove"
                onClick={(e) => { e.stopPropagation(); setSelectedFile(null); setFileError('') }}
                title="Remove"
              >✕</button>
            </div>
          ) : (
            <div className="upload-prompt">
              <div className="upload-icon">☁️</div>
              <p className="upload-title">Drag &amp; drop your resume here</p>
              <p className="upload-sub">or</p>
              <button
                className="btn btn-secondary"
                style={{ pointerEvents: 'none' }}
                tabIndex={-1}
              >
                Choose File
              </button>
              <p className="upload-hint">PDF or DOCX · Max 10 MB</p>
            </div>
          )}
        </div>

        {/* File validation error */}
        {fileError && (
          <div className="alert alert-error" style={{ marginTop: '0.75rem' }}>
            ⚠ {fileError}
          </div>
        )}

        {/* Upload progress/status */}
        {uploadStatus !== 'idle' && uploadStatusMap[uploadStatus] && (
          <div className={`upload-status-banner ${uploadStatusMap[uploadStatus].cls}`} style={{ marginTop: '0.75rem' }}>
            <span>{uploadStatusMap[uploadStatus].icon}</span>
            <span>{uploadStatusMap[uploadStatus].text}</span>
            {uploadStatus === 'uploading' && (
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${uploadProgress}%` }} />
              </div>
            )}
          </div>
        )}

        {/* Upload button */}
        {selectedFile && (
          <button
            className="btn btn-primary"
            style={{ marginTop: '1rem', width: '100%' }}
            onClick={handleUpload}
            disabled={uploadStatus === 'uploading' || uploadStatus === 'processing'}
            id="upload-submit-btn"
          >
            {uploadStatus === 'uploading' ? (
              <><span className="btn-spinner" /> Uploading…</>
            ) : uploadStatus === 'processing' ? (
              <><span className="btn-spinner" /> Processing…</>
            ) : (
              '⬆️ Upload Resume'
            )}
          </button>
        )}
      </div>

      {/* ── Resume list ── */}
      <div className="resumes-list-section">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <h2 className="resumes-list-title" style={{ margin: 0 }}>Uploaded Resumes</h2>
          <button
            className="btn btn-ghost btn-sm"
            onClick={fetchResumes}
            disabled={listLoading}
            title="Refresh list from server"
          >
            {listLoading ? <><span className="btn-spinner" /> Loading…</> : '🔄 Refresh'}
          </button>
        </div>

        {listLoading ? (
          <div className="list-loading">
            <div className="route-spinner" />
            <span>Loading resumes…</span>
          </div>
        ) : listError ? (
          <div className="alert alert-error">{listError}</div>
        ) : resumes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <h3>No resumes yet</h3>
            <p>Upload your first resume to begin your ResumeAI journey.</p>
          </div>
        ) : (
          <div className="resume-cards">
            {resumes.map((resume) => (
              <div key={resume.id} className="resume-card" id={`resume-card-${resume.id}`}>
                <div className="resume-card-icon">
                  {resume.file_type === 'pdf' ? '📄' : '📝'}
                </div>
                <div className="resume-card-info">
                  <p className="resume-card-name">{resume.original_filename}</p>
                  <div className="resume-card-meta">
                    <span className="resume-type-tag">{resume.file_type.toUpperCase()}</span>
                    <span>{formatSize(resume.file_size)}</span>
                    <span>{formatDate(resume.created_at)}</span>
                    <StatusBadge status={resume.status} />
                  </div>
                </div>
                <div className="resume-card-actions">
                  <Link
                    to={`/resumes/${resume.id}`}
                    className="btn btn-ghost btn-sm"
                    title="View extracted text"
                  >
                    👁️ View
                  </Link>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleDownload(resume)}
                    disabled={downloadingId === resume.id}
                    title="Download"
                  >
                    {downloadingId === resume.id
                      ? <><span className="btn-spinner" /> …</>
                      : '⬇️ Download'}
                  </button>

                  {resume.status === 'analyzed' ? (
                    <Link
                      to={`/resumes/${resume.id}/analysis`}
                      className="btn btn-primary btn-sm"
                      title="View AI Analysis"
                      id={`view-analysis-btn-${resume.id}`}
                    >
                      ✨ View Analysis
                    </Link>
                  ) : (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleAnalyze(resume.id)}
                      disabled={analyzingId === resume.id || resume.status === 'analyzing'}
                      title="Analyze with Gemini AI"
                      id={`analyze-btn-${resume.id}`}
                    >
                      {analyzingId === resume.id || resume.status === 'analyzing' ? (
                        <><span className="btn-spinner" /> Analyzing…</>
                      ) : (
                        '✨ Analyze'
                      )}
                    </button>
                  )}

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => setDeleteTarget(resume)}
                    title="Delete"
                    id={`delete-btn-${resume.id}`}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete modal */}
      {deleteTarget && (
        <DeleteModal
          resume={deleteTarget}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          deleting={deleting}
        />
      )}
    </div>
  )
}

export default Resumes
