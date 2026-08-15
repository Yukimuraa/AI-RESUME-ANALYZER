import React from 'react'

export default function TechDeveloperTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'Software Engineer'
  const contactParts = [
    p.email,
    p.phone,
    [p.city, p.country].filter(Boolean).join(', '),
    p.github ? `github: ${p.github.replace(/^https?:\/\//, '')}` : null,
    p.linkedin ? `linkedin: ${p.linkedin.replace(/^https?:\/\//, '')}` : null,
    p.portfolio ? `portfolio: ${p.portfolio.replace(/^https?:\/\//, '')}` : null,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-tech-developer ${isPreview ? 'is-preview' : ''}`}>
      {/* Dev Header */}
      <header className="dev-header">
        <div className="dev-title-row">
          <h1 className="dev-name">{fullName}</h1>
          {p.professional_title && <span className="dev-role-tag">&lt;{p.professional_title} /&gt;</span>}
        </div>
        {contactParts.length > 0 && (
          <div className="dev-contact-bar">
            {contactParts.map((item, idx) => (
              <span key={idx} className="dev-contact-chip">{item}</span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="dev-section">
          <h2 className="dev-section-title">// SUMMARY</h2>
          <p className="dev-body-text">{summary}</p>
        </section>
      )}

      {/* Technical Skills */}
      {skills.length > 0 && (
        <section className="dev-section">
          <h2 className="dev-section-title">// TECHNICAL SKILLS</h2>
          <div className="dev-skills-wrap">
            {skills.map((s, idx) => {
              const name = typeof s === 'object' ? s.name : s
              return (
                <span key={idx} className="dev-tech-pill">{name}</span>
              )
            })}
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section className="dev-section">
          <h2 className="dev-section-title">// FEATURED PROJECTS</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="dev-item">
              <div className="dev-item-header">
                <div>
                  <strong className="dev-proj-name">{proj.project_name || 'Project Name'}</strong>
                  {proj.role && <span className="dev-proj-role"> ({proj.role})</span>}
                </div>
                {proj.project_url && <span className="dev-url-badge">{proj.project_url}</span>}
              </div>
              {proj.technologies && (
                <div className="dev-tech-stack">
                  <strong>Stack:</strong> {proj.technologies}
                </div>
              )}
              {proj.description && <p className="dev-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="dev-section">
          <h2 className="dev-section-title">// WORK EXPERIENCE</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="dev-item">
              <div className="dev-item-header">
                <div>
                  <strong className="dev-role">{exp.job_title || 'Software Engineer'}</strong>
                  <span className="dev-company"> @ {exp.company || 'Tech Corp'}</span>
                  {exp.location && <span className="dev-loc"> [{exp.location}]</span>}
                </div>
                <span className="dev-date">
                  {exp.start_date || 'Start'} - {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="dev-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="dev-bullets">
                  {exp.achievements.split('\n').filter(Boolean).map((ach, i) => (
                    <li key={i}>{ach.replace(/^[•\-\*]\s*/, '')}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="dev-section">
          <h2 className="dev-section-title">// EDUCATION</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="dev-item">
              <div className="dev-item-header">
                <div>
                  <strong className="dev-role">{edu.degree || 'Degree'}</strong>
                  <span className="dev-company"> — {edu.school || 'University'}</span>
                </div>
                <span className="dev-date">{edu.start_date || ''} {edu.end_date ? `- ${edu.end_date}` : ''}</span>
              </div>
              {edu.description && <p className="dev-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="dev-section">
          <h2 className="dev-section-title">// CERTIFICATIONS</h2>
          <div className="dev-cert-list">
            {certifications.map((cert, idx) => (
              <div key={cert.id || idx} className="dev-cert-row">
                <span>
                  <strong>{cert.certification_name || 'Certification'}</strong>
                  {cert.issuing_organization && ` — ${cert.issuing_organization}`}
                </span>
                <span className="dev-date">{cert.issue_date || ''}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="dev-section">
          <h2 className="dev-section-title">// SPOKEN LANGUAGES</h2>
          <p className="dev-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join(', ')}
          </p>
        </section>
      )}
    </div>
  )
}
