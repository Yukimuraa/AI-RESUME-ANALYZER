import React from 'react'

export default function ProfessionalTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'Your Name'
  const contactParts = [
    p.email,
    p.phone,
    [p.address, p.city, p.country].filter(Boolean).join(', '),
    p.linkedin,
    p.github,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-professional ${isPreview ? 'is-preview' : ''}`}>
      {/* Header */}
      <header className="prof-header">
        <h1 className="prof-name">{fullName}</h1>
        {p.professional_title && <p className="prof-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <div className="prof-contact-bar">
            {contactParts.map((item, idx) => (
              <span key={idx}>
                {idx > 0 && <span className="prof-dot"> • </span>}
                {item}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="prof-section">
          <h2 className="prof-section-title">EXECUTIVE SUMMARY</h2>
          <p className="prof-body-text">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="prof-section">
          <h2 className="prof-section-title">EDUCATION &amp; CREDENTIALS</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="prof-item">
              <div className="prof-item-top">
                <div>
                  <strong className="prof-role">{edu.degree || 'Degree'}</strong>
                  <span className="prof-at">, </span>
                  <span className="prof-company">{edu.school || 'Institution'}</span>
                  {edu.location && <span className="prof-location"> — {edu.location}</span>}
                </div>
                <span className="prof-date">
                  {edu.start_date || ''} {edu.end_date ? `- ${edu.end_date}` : ''}
                </span>
              </div>
              {edu.description && <p className="prof-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="prof-section">
          <h2 className="prof-section-title">PROFESSIONAL EXPERIENCE</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="prof-item">
              <div className="prof-item-top">
                <div className="prof-role-company">
                  <strong className="prof-role">{exp.job_title || 'Job Title'}</strong>
                  <span className="prof-at"> at </span>
                  <span className="prof-company">{exp.company || 'Company'}</span>
                  {exp.location && <span className="prof-location"> ({exp.location})</span>}
                </div>
                <span className="prof-date">
                  {exp.start_date || 'Start'} - {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="prof-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="prof-bullets">
                  {exp.achievements.split('\n').filter(Boolean).map((ach, i) => (
                    <li key={i}>{ach.replace(/^[•\-\*]\s*/, '')}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="prof-section">
          <h2 className="prof-section-title">AREAS OF EXPERTISE</h2>
          <div className="prof-skills-container">
            {skills.map((s, idx) => {
              const name = typeof s === 'object' ? s.name : s
              return (
                <span key={idx} className="prof-skill-tag">
                  {name}
                </span>
              )
            })}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="prof-section">
          <h2 className="prof-section-title">NOTABLE PROJECTS</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="prof-item">
              <div className="prof-item-top">
                <strong className="prof-role">
                  {proj.project_name || 'Project Name'}
                  {proj.role ? ` — ${proj.role}` : ''}
                </strong>
                {proj.project_url && <span className="prof-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && (
                <div className="prof-tech">
                  <strong>Technologies:</strong> {proj.technologies}
                </div>
              )}
              {proj.description && <p className="prof-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="prof-section">
          <h2 className="prof-section-title">CERTIFICATIONS</h2>
          <div className="prof-cert-grid">
            {certifications.map((cert, idx) => (
              <div key={cert.id || idx} className="prof-cert-item">
                <strong>{cert.certification_name || 'Certification'}</strong>
                {cert.issuing_organization && <span> — {cert.issuing_organization}</span>}
                {cert.issue_date && <span className="prof-date-muted"> ({cert.issue_date})</span>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="prof-section">
          <h2 className="prof-section-title">LANGUAGES</h2>
          <p className="prof-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Proficient'})` : l)).join(' • ')}
          </p>
        </section>
      )}
    </div>
  )
}
