import React, { useState, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import TemplateRenderer, { TEMPLATES } from '../components/templates/TemplateRenderer'
import { TEMPLATE_SAMPLES, SAMPLE_PREVIEW_RESUME } from '../components/templates/sampleResumeData'
import builderResumeService from '../services/builderResumeService'

const FILTER_CATEGORIES = [
  { id: 'all', label: 'All Templates' },
  { id: 'ats_friendly', label: 'ATS-Friendly' },
  { id: 'professional', label: 'Professional & Corporate' },
  { id: 'tech', label: 'IT / Developer' },
  { id: 'graduate', label: 'Fresh Graduate' },
  { id: 'creative', label: 'Creative' },
  { id: 'academic', label: 'Academic / CV' },
]

export default function TemplateGallery() {
  const navigate = useNavigate()
  const [creatingId, setCreatingId] = useState(null)
  const [resumeTitle, setResumeTitle] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const handleOpenCreateModal = (tpl) => {
    setSelectedTemplate(tpl)
    setResumeTitle(`My ${tpl.name} Resume`)
    setShowModal(true)
  }

  const handleConfirmCreate = async (e) => {
    e.preventDefault()
    if (!selectedTemplate) return

    setCreatingId(selectedTemplate.id)
    try {
      const newResume = await builderResumeService.createResume({
        title: resumeTitle.trim() || `My ${selectedTemplate.name} Resume`,
        template: selectedTemplate.id,
      })
      setShowModal(false)
      navigate(`/resume-builder/${newResume.id}`)
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Failed to create resume.')
    } finally {
      setCreatingId(null)
    }
  }

  // Filter templates by category and search term
  const filteredTemplates = useMemo(() => {
    return TEMPLATES.filter((tpl) => {
      // Category filter
      const matchesCategory =
        activeCategory === 'all' ||
        tpl.category === activeCategory ||
        (activeCategory === 'ats_friendly' && tpl.badge === 'ATS-Friendly')

      // Search filter
      const matchesSearch =
        searchQuery.trim() === '' ||
        tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tpl.description.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <div className="template-gallery-page">
      {/* Header */}
      <div className="gallery-header">
        <Link to="/resume-builder" className="btn btn-ghost btn-sm gallery-back-btn">
          ← Back to Resume Builder
        </Link>
        <h1 className="gallery-title">Choose Your Resume Template</h1>
        <p className="gallery-subtitle">
          Select a professional template for your resume. You can change your template anytime without losing your resume information.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="gallery-controls-bar">
        {/* Search input */}
        <div className="gallery-search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="gallery-search-input"
            placeholder="Search templates (e.g. ATS, Modern, Developer, Executive)…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear-btn" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="gallery-filter-pills">
          {FILTER_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? TEMPLATES.length
                : cat.id === 'ats_friendly'
                ? TEMPLATES.filter((t) => t.badge === 'ATS-Friendly').length
                : TEMPLATES.filter((t) => t.category === cat.id).length

            return (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label} <span className="filter-count">({count})</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Templates Grid (12 Templates) */}
      {filteredTemplates.length === 0 ? (
        <div className="empty-templates-state">
          <span className="empty-icon">📑</span>
          <h3>No templates found matching "{searchQuery}"</h3>
          <p>Try searching for a different keyword or reset the category filter.</p>
          <button
            className="btn btn-secondary btn-sm"
            style={{ marginTop: '1rem' }}
            onClick={() => {
              setSearchQuery('')
              setActiveCategory('all')
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="templates-grid">
          {filteredTemplates.map((tpl) => {
            const sampleData = TEMPLATE_SAMPLES[tpl.id] || SAMPLE_PREVIEW_RESUME

            return (
              <div key={tpl.id} className="template-card">
                {/* Miniature A4 Document Preview Card */}
                <div
                  className="template-preview-wrapper"
                  onClick={() => handleOpenCreateModal(tpl)}
                  title={`Click to choose ${tpl.name}`}
                >
                  {/* ATS-Friendly badge placed neatly in the top-right corner */}
                  {tpl.badge && (
                    <span className="template-badge-pill">{tpl.badge}</span>
                  )}

                  <div className="template-preview-a4">
                    <TemplateRenderer
                      template={tpl.id}
                      resumeData={sampleData}
                      isPreview={true}
                    />
                  </div>
                </div>

                {/* Card Footer Info & CTA */}
                <div className="template-card-body">
                  <div className="template-card-header">
                    <h3 className="template-card-name">{tpl.name}</h3>
                  </div>
                  <p className="template-card-desc">{tpl.description}</p>
                  <button
                    type="button"
                    className="btn btn-primary template-choose-btn"
                    onClick={() => handleOpenCreateModal(tpl)}
                    disabled={creatingId === tpl.id}
                  >
                    {creatingId === tpl.id ? (
                      <>
                        <span className="btn-spinner" /> Creating…
                      </>
                    ) : (
                      'Choose Template'
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal to Name Resume */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">📄</div>
            <h3 className="modal-title">Name Your Resume</h3>
            <p className="modal-body">
              Chosen Template: <strong>{selectedTemplate?.name}</strong>
            </p>
            <form onSubmit={handleConfirmCreate}>
              <div className="form-group" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
                <label className="form-label">Resume Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Full Stack Developer 2026"
                  value={resumeTitle}
                  onChange={(e) => setResumeTitle(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setShowModal(false)}
                  disabled={creatingId !== null}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={creatingId !== null}
                >
                  {creatingId ? (
                    <>
                      <span className="btn-spinner" /> Creating…
                    </>
                  ) : (
                    'Start Building'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
