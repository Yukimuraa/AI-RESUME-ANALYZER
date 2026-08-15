import React from 'react'

export default function ExecutiveTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'Executive Leader'
  const contactParts = [
    [p.address, p.city, p.country].filter(Boolean).join(', '),
    p.phone,
    p.email,
    p.linkedin,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-executive ${isPreview ? 'is-preview' : ''}`}>
      {/* Executive Header Banner */}
      <header className="exec-header">
        <h1 className="exec-name">{fullName}</h1>
        {p.professional_title && <p className="exec-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <div className="exec-contact-bar">
            {contactParts.map((item, idx) => (
              <span key={idx} className="exec-contact-item">
                {idx > 0 && <span className="exec-sep"> | </span>}
                {item}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Executive Summary */}
      {summary && (
        <section className="exec-section">
          <h2 className="exec-section-title">EXECUTIVE SUMMARY</h2>
          <p className="exec-body-text">{summary}</p>
        </section>
      )}

      {/* Core Competencies / Skills */}
      {skills.length > 0 && (
        <section className="exec-section">
          <h2 className="exec-section-title">CORE LEADERSHIP &amp; EXPERTISE</h2>
          <div className="exec-skills-grid">
            {skills.map((s, idx) => {
              const name = typeof s === 'object' ? s.name : s
              return (
                <span key={idx} className="exec-skill-badge">{name}</span>
              )
            })}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section className="exec-section">
          <h2 className="exec-section-title">PROFESSIONAL EXPERIENCE</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="exec-item">
              <div className="exec-item-header">
                <div>
                  <strong className="exec-role">{exp.job_title || 'Executive Title'}</strong>
                  <span className="exec-company"> — {exp.company || 'Enterprise Corp'}</span>
                  {exp.location && <span className="exec-loc"> ({exp.location})</span>}
                </div>
                <span className="exec-date">
                  {exp.start_date || 'Start'} - {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="exec-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="exec-bullets">
                  {exp.achievements.split('\n').filter(Boolean).map((ach, i) => (
                    <li key={i}>{ach.replace(/^[•\-\*]\s*/, '')}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Strategic Projects */}
      {projects.length > 0 && (
        <section className="exec-section">
          <h2 className="exec-section-title">STRATEGIC INITIATIVES &amp; PROJECTS</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="exec-item">
              <div className="exec-item-header">
                <strong className="exec-role">
                  {proj.project_name || 'Project'}
                  {proj.role ? ` (${proj.role})` : ''}
                </strong>
                {proj.project_url && <span className="exec-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && <p className="exec-tech"><strong>Scope:</strong> {proj.technologies}</p>}
              {proj.description && <p className="exec-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="exec-section">
          <h2 className="exec-section-title">EDUCATION &amp; CREDENTIALS</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="exec-item">
              <div className="exec-item-header">
                <div>
                  <strong className="exec-role">{edu.degree || 'Degree'}</strong>
                  <span className="exec-company"> — {edu.school || 'University'}</span>
                  {edu.location && <span className="exec-loc"> ({edu.location})</span>}
                </div>
                <span className="exec-date">{edu.start_date || ''} {edu.end_date ? `- ${edu.end_date}` : ''}</span>
              </div>
              {edu.description && <p className="exec-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="exec-section">
          <h2 className="exec-section-title">BOARD CERTIFICATIONS &amp; LICENSES</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="exec-cert-row">
              <span>
                <strong>{cert.certification_name || 'Certification'}</strong>
                {cert.issuing_organization && ` — ${cert.issuing_organization}`}
              </span>
              <span className="exec-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="exec-section">
          <h2 className="exec-section-title">LANGUAGES</h2>
          <p className="exec-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join(' • ')}
          </p>
        </section>
      )}
    </div>
  )
}
