import React from 'react'

export default function CorporateTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'Corporate Professional'
  const contactParts = [
    [p.address, p.city, p.country].filter(Boolean).join(', '),
    p.phone,
    p.email,
    p.linkedin,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-corporate ${isPreview ? 'is-preview' : ''}`}>
      {/* Corporate Header */}
      <header className="corp-header">
        <div className="corp-header-main">
          <h1 className="corp-name">{fullName}</h1>
          {p.professional_title && <p className="corp-title">{p.professional_title}</p>}
        </div>
        {contactParts.length > 0 && (
          <div className="corp-contact-grid">
            {contactParts.map((item, idx) => (
              <span key={idx} className="corp-contact-item">{item}</span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="corp-section">
          <h2 className="corp-section-title">EXECUTIVE PROFILE</h2>
          <p className="corp-body-text">{summary}</p>
        </section>
      )}

      {/* Areas of Expertise / Skills */}
      {skills.length > 0 && (
        <section className="corp-section">
          <h2 className="corp-section-title">CORE QUALIFICATIONS &amp; COMPETENCIES</h2>
          <div className="corp-skills-list">
            {skills.map((s, idx) => {
              const name = typeof s === 'object' ? s.name : s
              return (
                <span key={idx} className="corp-skill-item">▪ {name}</span>
              )
            })}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="corp-section">
          <h2 className="corp-section-title">EMPLOYMENT HISTORY</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="corp-item">
              <div className="corp-item-header">
                <div>
                  <strong className="corp-role">{exp.job_title || 'Position'}</strong>
                  <span className="corp-company"> | {exp.company || 'Organization'}</span>
                  {exp.location && <span className="corp-loc"> ({exp.location})</span>}
                </div>
                <span className="corp-date">
                  {exp.start_date || 'Start'} – {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="corp-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="corp-bullets">
                  {exp.achievements.split('\n').filter(Boolean).map((ach, i) => (
                    <li key={i}>{ach.replace(/^[•\-\*]\s*/, '')}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="corp-section">
          <h2 className="corp-section-title">BUSINESS PROJECTS &amp; CASE STUDIES</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="corp-item">
              <div className="corp-item-header">
                <strong className="corp-role">
                  {proj.project_name || 'Project'}
                  {proj.role ? ` (${proj.role})` : ''}
                </strong>
                {proj.project_url && <span className="corp-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && <p className="corp-tech"><strong>Tools &amp; Methodologies:</strong> {proj.technologies}</p>}
              {proj.description && <p className="corp-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="corp-section">
          <h2 className="corp-section-title">EDUCATION &amp; DEGREES</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="corp-item">
              <div className="corp-item-header">
                <div>
                  <strong className="corp-role">{edu.degree || 'Degree'}</strong>
                  <span className="corp-company"> — {edu.school || 'University'}</span>
                  {edu.location && <span className="corp-loc"> ({edu.location})</span>}
                </div>
                <span className="corp-date">{edu.start_date || ''} {edu.end_date ? `– ${edu.end_date}` : ''}</span>
              </div>
              {edu.description && <p className="corp-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="corp-section">
          <h2 className="corp-section-title">PROFESSIONAL LICENSES &amp; CERTIFICATIONS</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="corp-cert-row">
              <span>
                <strong>{cert.certification_name || 'Certification'}</strong>
                {cert.issuing_organization && ` — ${cert.issuing_organization}`}
              </span>
              <span className="corp-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="corp-section">
          <h2 className="corp-section-title">LANGUAGES</h2>
          <p className="corp-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join('  |  ')}
          </p>
        </section>
      )}
    </div>
  )
}
