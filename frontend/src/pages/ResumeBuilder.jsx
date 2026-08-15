import React, { useState, useEffect, useCallback } from 'react'
import { useParams, Link, useSearchParams } from 'react-router-dom'
import builderResumeService from '../services/builderResumeService'
import TemplateRenderer, { TEMPLATES } from '../components/templates/TemplateRenderer'
import { downloadResumeAsPDF } from '../utils/pdfExport'

export default function ResumeBuilder() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()

  const [resume, setResume] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') === 'preview' ? 'preview' : 'edit')

  // Collapsible section state
  const [openSections, setOpenSections] = useState({
    personal: true,
    summary: true,
    skills: true,
    experience: true,
    education: true,
    projects: false,
    certifications: false,
    languages: false,
  })

  const toggleSection = (sectionKey) => {
    setOpenSections((prev) => ({ ...prev, [sectionKey]: !prev[sectionKey] }))
  }

  // Load resume data
  const loadResume = useCallback(async () => {
    setLoading(true)
    try {
      const data = await builderResumeService.getResume(id)
      setResume(data)
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Failed to load resume.')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    loadResume()
  }, [loadResume])

  // Save handler
  const handleSave = async (showNotification = true) => {
    if (!resume) return
    setSaving(true)
    setSaveMsg('')
    try {
      const updated = await builderResumeService.updateResume(id, resume)
      setResume(updated)
      if (showNotification) {
        setSaveMsg('Resume saved successfully.')
        setTimeout(() => setSaveMsg(''), 3500)
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message || 'Failed to save resume.')
    } finally {
      setSaving(false)
    }
  }

  // Live update helper for nested personal_info
  const updatePersonalInfo = (field, value) => {
    setResume((prev) => ({
      ...prev,
      personal_info: {
        ...(prev?.personal_info || {}),
        [field]: value,
      },
    }))
  }

  // Generic array item updater
  const updateArrayItem = (section, index, field, value) => {
    setResume((prev) => {
      const list = [...(prev?.[section] || [])]
      list[index] = { ...list[index], [field]: value }
      return { ...prev, [section]: list }
    })
  }

  // Generic array item adder
  const addArrayItem = (section, newItem) => {
    setResume((prev) => ({
      ...prev,
      [section]: [...(prev?.[section] || []), { id: Date.now(), ...newItem }],
    }))
    setOpenSections((prev) => ({ ...prev, [section]: true }))
  }

  // Generic array item remover
  const removeArrayItem = (section, index) => {
    setResume((prev) => {
      const list = [...(prev?.[section] || [])]
      list.splice(index, 1)
      return { ...prev, [section]: list }
    })
  }

  // Template switch handler (Never loses data!)
  const handleTemplateChange = (templateId) => {
    setResume((prev) => ({ ...prev, template: templateId }))
  }

  // PDF Export trigger
  const handleDownloadPDF = async () => {
    if (downloading) return
    setDownloading(true)
    try {
      const safeTitle = (resume?.title || 'Resume').replace(/[^a-zA-Z0-9_-]/g, '_')
      await downloadResumeAsPDF('resume-print-area', `${safeTitle}.pdf`)
    } catch (err) {
      console.error('PDF download error:', err)
      window.print()
    } finally {
      setDownloading(false)
    }
  }

  if (loading) {
    return (
      <div className="builder-loading-page">
        <div className="route-spinner" />
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Loading Resume Builder…</p>
      </div>
    )
  }

  if (!resume) {
    return (
      <div className="builder-loading-page">
        <div className="alert alert-error">
          <h3>Resume not found</h3>
          <Link to="/resume-builder" className="btn btn-secondary" style={{ marginTop: '1rem' }}>
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  const p = resume.personal_info || {}

  return (
    <div className="resume-builder-layout">
      {/* Top Action Bar */}
      <div className="builder-topbar">
        <div className="topbar-left">
          <Link to="/resume-builder" className="btn btn-ghost btn-sm">
            ← Dashboard
          </Link>
          <input
            type="text"
            className="builder-title-input"
            value={resume.title || ''}
            onChange={(e) => setResume((prev) => ({ ...prev, title: e.target.value }))}
            placeholder="Resume Title"
            title="Click to rename resume"
          />
        </div>

        <div className="topbar-right">
          {/* Template Switcher Dropdown */}
          <div className="template-select-group">
            <span className="template-select-label">Template:</span>
            <select
              className="template-select-dropdown"
              value={resume.template || 'ats_classic'}
              onChange={(e) => handleTemplateChange(e.target.value)}
            >
              {TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} (ATS)
                </option>
              ))}
            </select>
          </div>

          {/* Status selector */}
          <select
            className="status-select-dropdown"
            value={resume.status || 'draft'}
            onChange={(e) => setResume((prev) => ({ ...prev, status: e.target.value }))}
          >
            <option value="draft">Draft</option>
            <option value="completed">Completed</option>
          </select>

          {/* Save Button */}
          <button className="btn btn-primary btn-sm" onClick={() => handleSave(true)} disabled={saving}>
            {saving ? <><span className="btn-spinner" /> Saving…</> : '💾 Save Resume'}
          </button>

          {/* Print / Download PDF */}
          <button
            className="btn btn-secondary btn-sm"
            onClick={handleDownloadPDF}
            disabled={downloading}
            title="Download formatted PDF resume"
          >
            {downloading ? <><span className="btn-spinner" /> Generating PDF…</> : '🖨️ Download PDF'}
          </button>
        </div>
      </div>

      {/* Save Notification Toast */}
      {saveMsg && <div className="save-toast-banner">✓ {saveMsg}</div>}

      {/* Mobile Tab Switcher */}
      <div className="builder-mobile-tabs">
        <button
          className={`tab-btn ${activeTab === 'edit' ? 'active' : ''}`}
          onClick={() => setActiveTab('edit')}
        >
          ✏️ Edit Information
        </button>
        <button
          className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          👁️ Live Preview
        </button>
      </div>

      {/* Main Builder Workspace */}
      <div className="builder-workspace">
        {/* LEFT COLUMN: FORM EDITOR */}
        <div className={`builder-editor-pane ${activeTab === 'edit' ? 'show-pane' : 'hide-pane-mobile'}`}>
          <div className="editor-accordion">
            {/* 1. Personal Information */}
            <div className="accordion-section">
              <button
                type="button"
                className="accordion-header"
                onClick={() => toggleSection('personal')}
              >
                <span>👤 Personal Information</span>
                <span className="accordion-arrow">{openSections.personal ? '▲' : '▼'}</span>
              </button>
              {openSections.personal && (
                <div className="accordion-content">
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={p.first_name || ''}
                        onChange={(e) => updatePersonalInfo('first_name', e.target.value)}
                        placeholder="John"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={p.last_name || ''}
                        onChange={(e) => updatePersonalInfo('last_name', e.target.value)}
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Professional Title</label>
                    <input
                      type="text"
                      className="form-input"
                      value={p.professional_title || ''}
                      onChange={(e) => updatePersonalInfo('professional_title', e.target.value)}
                      placeholder="e.g. Senior Full Stack Engineer"
                    />
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-input"
                        value={p.email || ''}
                        onChange={(e) => updatePersonalInfo('email', e.target.value)}
                        placeholder="john.doe@example.com"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input
                        type="text"
                        className="form-input"
                        value={p.phone || ''}
                        onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        className="form-input"
                        value={p.city || ''}
                        onChange={(e) => updatePersonalInfo('city', e.target.value)}
                        placeholder="San Francisco, CA"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Country</label>
                      <input
                        type="text"
                        className="form-input"
                        value={p.country || ''}
                        onChange={(e) => updatePersonalInfo('country', e.target.value)}
                        placeholder="USA"
                      />
                    </div>
                  </div>

                  <div className="form-grid-3">
                    <div className="form-group">
                      <label className="form-label">LinkedIn</label>
                      <input
                        type="text"
                        className="form-input"
                        value={p.linkedin || ''}
                        onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                        placeholder="linkedin.com/in/username"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">GitHub</label>
                      <input
                        type="text"
                        className="form-input"
                        value={p.github || ''}
                        onChange={(e) => updatePersonalInfo('github', e.target.value)}
                        placeholder="github.com/username"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Portfolio</label>
                      <input
                        type="text"
                        className="form-input"
                        value={p.portfolio || ''}
                        onChange={(e) => updatePersonalInfo('portfolio', e.target.value)}
                        placeholder="yourportfolio.com"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Professional Summary */}
            <div className="accordion-section">
              <button
                type="button"
                className="accordion-header"
                onClick={() => toggleSection('summary')}
              >
                <span>📝 Professional Summary</span>
                <span className="accordion-arrow">{openSections.summary ? '▲' : '▼'}</span>
              </button>
              {openSections.summary && (
                <div className="accordion-content">
                  <div className="form-group">
                    <textarea
                      className="form-textarea"
                      rows={4}
                      value={resume.summary || ''}
                      onChange={(e) => setResume((prev) => ({ ...prev, summary: e.target.value }))}
                      placeholder="Write a concise 2-4 sentence summary emphasizing your background, key strengths, and career highlights..."
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Skills */}
            <div className="accordion-section">
              <div className="accordion-header-row">
                <button
                  type="button"
                  className="accordion-header-btn"
                  onClick={() => toggleSection('skills')}
                >
                  <span>🛠️ Skills ({(resume.skills || []).length})</span>
                  <span className="accordion-arrow">{openSections.skills ? '▲' : '▼'}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs"
                  onClick={() => addArrayItem('skills', { name: '', category: 'Technical' })}
                >
                  + Add Skill
                </button>
              </div>

              {openSections.skills && (
                <div className="accordion-content">
                  {(resume.skills || []).map((skill, idx) => (
                    <div key={skill.id || idx} className="item-row">
                      <input
                        type="text"
                        className="form-input"
                        value={typeof skill === 'object' ? skill.name : skill}
                        onChange={(e) => updateArrayItem('skills', idx, 'name', e.target.value)}
                        placeholder="Skill (e.g. JavaScript, React, Project Management)"
                      />
                      <button
                        type="button"
                        className="btn-item-delete"
                        onClick={() => removeArrayItem('skills', idx)}
                        title="Remove skill"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  {(resume.skills || []).length === 0 && (
                    <p className="empty-subtext">No skills added. Click "+ Add Skill" to list your skills.</p>
                  )}
                </div>
              )}
            </div>

            {/* 4. Work Experience */}
            <div className="accordion-section">
              <div className="accordion-header-row">
                <button
                  type="button"
                  className="accordion-header-btn"
                  onClick={() => toggleSection('experience')}
                >
                  <span>💼 Work Experience ({(resume.experience || []).length})</span>
                  <span className="accordion-arrow">{openSections.experience ? '▲' : '▼'}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs"
                  onClick={() =>
                    addArrayItem('experience', {
                      job_title: '',
                      company: '',
                      location: '',
                      start_date: '',
                      end_date: '',
                      currently_working: false,
                      description: '',
                      achievements: '',
                    })
                  }
                >
                  + Add Experience
                </button>
              </div>

              {openSections.experience && (
                <div className="accordion-content">
                  {(resume.experience || []).map((exp, idx) => (
                    <div key={exp.id || idx} className="repeatable-card">
                      <div className="repeatable-card-header">
                        <strong>#{idx + 1} {exp.job_title || 'New Experience'}</strong>
                        <button
                          type="button"
                          className="btn-item-delete"
                          onClick={() => removeArrayItem('experience', idx)}
                        >
                          ✕ Remove
                        </button>
                      </div>

                      <div className="form-grid-2">
                        <div className="form-group">
                          <label className="form-label">Job Title</label>
                          <input
                            type="text"
                            className="form-input"
                            value={exp.job_title || ''}
                            onChange={(e) => updateArrayItem('experience', idx, 'job_title', e.target.value)}
                            placeholder="Full Stack Developer"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Company Name</label>
                          <input
                            type="text"
                            className="form-input"
                            value={exp.company || ''}
                            onChange={(e) => updateArrayItem('experience', idx, 'company', e.target.value)}
                            placeholder="Tech Solutions Inc."
                          />
                        </div>
                      </div>

                      <div className="form-grid-3">
                        <div className="form-group">
                          <label className="form-label">Location</label>
                          <input
                            type="text"
                            className="form-input"
                            value={exp.location || ''}
                            onChange={(e) => updateArrayItem('experience', idx, 'location', e.target.value)}
                            placeholder="Manila / Remote"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Start Date</label>
                          <input
                            type="text"
                            className="form-input"
                            value={exp.start_date || ''}
                            onChange={(e) => updateArrayItem('experience', idx, 'start_date', e.target.value)}
                            placeholder="Jan 2023"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">End Date</label>
                          <input
                            type="text"
                            className="form-input"
                            value={exp.end_date || ''}
                            disabled={exp.currently_working}
                            onChange={(e) => updateArrayItem('experience', idx, 'end_date', e.target.value)}
                            placeholder="Present / Dec 2024"
                          />
                        </div>
                      </div>

                      <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                        <label className="form-checkbox-label">
                          <input
                            type="checkbox"
                            checked={!!exp.currently_working}
                            onChange={(e) => updateArrayItem('experience', idx, 'currently_working', e.target.checked)}
                          />
                          <span>I currently work here</span>
                        </label>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Description &amp; Achievements (One per line for bullet points)</label>
                        <textarea
                          className="form-textarea"
                          rows={3}
                          value={exp.achievements || exp.description || ''}
                          onChange={(e) => updateArrayItem('experience', idx, 'achievements', e.target.value)}
                          placeholder="• Built high-performance REST APIs improving data throughput by 30%&#10;• Led code review processes across 5 engineers"
                        />
                      </div>
                    </div>
                  ))}
                  {(resume.experience || []).length === 0 && (
                    <p className="empty-subtext">No work experience added yet.</p>
                  )}
                </div>
              )}
            </div>

            {/* 5. Education */}
            <div className="accordion-section">
              <div className="accordion-header-row">
                <button
                  type="button"
                  className="accordion-header-btn"
                  onClick={() => toggleSection('education')}
                >
                  <span>🎓 Education ({(resume.education || []).length})</span>
                  <span className="accordion-arrow">{openSections.education ? '▲' : '▼'}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs"
                  onClick={() =>
                    addArrayItem('education', {
                      degree: '',
                      school: '',
                      location: '',
                      start_date: '',
                      end_date: '',
                      description: '',
                    })
                  }
                >
                  + Add Education
                </button>
              </div>

              {openSections.education && (
                <div className="accordion-content">
                  {(resume.education || []).map((edu, idx) => (
                    <div key={edu.id || idx} className="repeatable-card">
                      <div className="repeatable-card-header">
                        <strong>#{idx + 1} {edu.degree || 'Education Entry'}</strong>
                        <button
                          type="button"
                          className="btn-item-delete"
                          onClick={() => removeArrayItem('education', idx)}
                        >
                          ✕ Remove
                        </button>
                      </div>

                      <div className="form-grid-2">
                        <div className="form-group">
                          <label className="form-label">Degree / Major</label>
                          <input
                            type="text"
                            className="form-input"
                            value={edu.degree || ''}
                            onChange={(e) => updateArrayItem('education', idx, 'degree', e.target.value)}
                            placeholder="BS in Computer Science"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">School / University</label>
                          <input
                            type="text"
                            className="form-input"
                            value={edu.school || ''}
                            onChange={(e) => updateArrayItem('education', idx, 'school', e.target.value)}
                            placeholder="University Name"
                          />
                        </div>
                      </div>

                      <div className="form-grid-3">
                        <div className="form-group">
                          <label className="form-label">Location</label>
                          <input
                            type="text"
                            className="form-input"
                            value={edu.location || ''}
                            onChange={(e) => updateArrayItem('education', idx, 'location', e.target.value)}
                            placeholder="City, State"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Start Date</label>
                          <input
                            type="text"
                            className="form-input"
                            value={edu.start_date || ''}
                            onChange={(e) => updateArrayItem('education', idx, 'start_date', e.target.value)}
                            placeholder="2018"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Graduation Date</label>
                          <input
                            type="text"
                            className="form-input"
                            value={edu.end_date || ''}
                            onChange={(e) => updateArrayItem('education', idx, 'end_date', e.target.value)}
                            placeholder="2022"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  {(resume.education || []).length === 0 && (
                    <p className="empty-subtext">No education entries added yet.</p>
                  )}
                </div>
              )}
            </div>

            {/* 6. Projects */}
            <div className="accordion-section">
              <div className="accordion-header-row">
                <button
                  type="button"
                  className="accordion-header-btn"
                  onClick={() => toggleSection('projects')}
                >
                  <span>🚀 Projects ({(resume.projects || []).length})</span>
                  <span className="accordion-arrow">{openSections.projects ? '▲' : '▼'}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs"
                  onClick={() =>
                    addArrayItem('projects', {
                      project_name: '',
                      role: '',
                      technologies: '',
                      description: '',
                      project_url: '',
                    })
                  }
                >
                  + Add Project
                </button>
              </div>

              {openSections.projects && (
                <div className="accordion-content">
                  {(resume.projects || []).map((proj, idx) => (
                    <div key={proj.id || idx} className="repeatable-card">
                      <div className="repeatable-card-header">
                        <strong>#{idx + 1} {proj.project_name || 'New Project'}</strong>
                        <button
                          type="button"
                          className="btn-item-delete"
                          onClick={() => removeArrayItem('projects', idx)}
                        >
                          ✕ Remove
                        </button>
                      </div>

                      <div className="form-grid-2">
                        <div className="form-group">
                          <label className="form-label">Project Name</label>
                          <input
                            type="text"
                            className="form-input"
                            value={proj.project_name || ''}
                            onChange={(e) => updateArrayItem('projects', idx, 'project_name', e.target.value)}
                            placeholder="AI Resume Analyzer"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Role / Context</label>
                          <input
                            type="text"
                            className="form-input"
                            value={proj.role || ''}
                            onChange={(e) => updateArrayItem('projects', idx, 'role', e.target.value)}
                            placeholder="Lead Full Stack Engineer"
                          />
                        </div>
                      </div>

                      <div className="form-grid-2">
                        <div className="form-group">
                          <label className="form-label">Technologies Used</label>
                          <input
                            type="text"
                            className="form-input"
                            value={proj.technologies || ''}
                            onChange={(e) => updateArrayItem('projects', idx, 'technologies', e.target.value)}
                            placeholder="React, Laravel, MySQL, FastAPI"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Project Link / URL</label>
                          <input
                            type="text"
                            className="form-input"
                            value={proj.project_url || ''}
                            onChange={(e) => updateArrayItem('projects', idx, 'project_url', e.target.value)}
                            placeholder="https://github.com/username/project"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                          className="form-textarea"
                          rows={2}
                          value={proj.description || ''}
                          onChange={(e) => updateArrayItem('projects', idx, 'description', e.target.value)}
                          placeholder="Brief description of the project and key accomplishments..."
                        />
                      </div>
                    </div>
                  ))}
                  {(resume.projects || []).length === 0 && (
                    <p className="empty-subtext">No projects added yet.</p>
                  )}
                </div>
              )}
            </div>

            {/* 7. Certifications */}
            <div className="accordion-section">
              <div className="accordion-header-row">
                <button
                  type="button"
                  className="accordion-header-btn"
                  onClick={() => toggleSection('certifications')}
                >
                  <span>📜 Certifications ({(resume.certifications || []).length})</span>
                  <span className="accordion-arrow">{openSections.certifications ? '▲' : '▼'}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs"
                  onClick={() =>
                    addArrayItem('certifications', {
                      certification_name: '',
                      issuing_organization: '',
                      issue_date: '',
                    })
                  }
                >
                  + Add Cert
                </button>
              </div>

              {openSections.certifications && (
                <div className="accordion-content">
                  {(resume.certifications || []).map((cert, idx) => (
                    <div key={cert.id || idx} className="repeatable-card">
                      <div className="repeatable-card-header">
                        <strong>#{idx + 1} {cert.certification_name || 'New Certification'}</strong>
                        <button
                          type="button"
                          className="btn-item-delete"
                          onClick={() => removeArrayItem('certifications', idx)}
                        >
                          ✕ Remove
                        </button>
                      </div>
                      <div className="form-grid-3">
                        <div className="form-group">
                          <label className="form-label">Certification Name</label>
                          <input
                            type="text"
                            className="form-input"
                            value={cert.certification_name || ''}
                            onChange={(e) => updateArrayItem('certifications', idx, 'certification_name', e.target.value)}
                            placeholder="AWS Certified Developer"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Issuing Org</label>
                          <input
                            type="text"
                            className="form-input"
                            value={cert.issuing_organization || ''}
                            onChange={(e) => updateArrayItem('certifications', idx, 'issuing_organization', e.target.value)}
                            placeholder="Amazon Web Services"
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Issue Date</label>
                          <input
                            type="text"
                            className="form-input"
                            value={cert.issue_date || ''}
                            onChange={(e) => updateArrayItem('certifications', idx, 'issue_date', e.target.value)}
                            placeholder="2024"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  {(resume.certifications || []).length === 0 && (
                    <p className="empty-subtext">No certifications added yet.</p>
                  )}
                </div>
              )}
            </div>

            {/* 8. Languages */}
            <div className="accordion-section">
              <div className="accordion-header-row">
                <button
                  type="button"
                  className="accordion-header-btn"
                  onClick={() => toggleSection('languages')}
                >
                  <span>🌐 Languages ({(resume.languages || []).length})</span>
                  <span className="accordion-arrow">{openSections.languages ? '▲' : '▼'}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-xs"
                  onClick={() => addArrayItem('languages', { language: '', proficiency: 'Fluent' })}
                >
                  + Add Language
                </button>
              </div>

              {openSections.languages && (
                <div className="accordion-content">
                  {(resume.languages || []).map((lang, idx) => (
                    <div key={lang.id || idx} className="item-row">
                      <input
                        type="text"
                        className="form-input"
                        value={typeof lang === 'object' ? lang.language : lang}
                        onChange={(e) => updateArrayItem('languages', idx, 'language', e.target.value)}
                        placeholder="Language (e.g. English)"
                      />
                      <input
                        type="text"
                        className="form-input"
                        style={{ maxWidth: '150px' }}
                        value={typeof lang === 'object' ? lang.proficiency : 'Fluent'}
                        onChange={(e) => updateArrayItem('languages', idx, 'proficiency', e.target.value)}
                        placeholder="Proficiency"
                      />
                      <button
                        type="button"
                        className="btn-item-delete"
                        onClick={() => removeArrayItem('languages', idx)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  {(resume.languages || []).length === 0 && (
                    <p className="empty-subtext">No languages added yet.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LIVE RESUME PREVIEW */}
        <div className={`builder-preview-pane ${activeTab === 'preview' ? 'show-pane' : 'hide-pane-mobile'}`}>
          <div className="preview-toolbar">
            <div className="preview-indicator">
              <span className="live-dot" /> Live Preview · <strong>{resume.template?.replace('_', ' ').toUpperCase()}</strong>
            </div>
            <div className="ats-indicator-tag">
              ✓ ATS Optimized
            </div>
          </div>

          <div className="preview-viewport" id="resume-print-area">
            <TemplateRenderer template={resume.template} data={resume} />
          </div>
        </div>
      </div>
    </div>
  )
}
