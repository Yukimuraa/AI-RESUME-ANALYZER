import React from 'react'

export default function HarvardTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'ALEX MORGAN'
  const contactParts = [
    [p.address, p.city, p.country].filter(Boolean).join(', ') || p.city || '',
    p.phone,
    p.email,
    p.linkedin,
    p.github,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-harvard ${isPreview ? 'is-preview' : ''}`}>
      {/* Harvard Header */}
      <header className="harvard-header">
        <h1 className="harvard-name">{fullName}</h1>
        {p.professional_title && <p className="harvard-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <p className="harvard-contact">
            {contactParts.map((item, idx) => (
              <span key={idx}>
                {idx > 0 && <span className="harvard-sep"> | </span>}
                {item}
              </span>
            ))}
          </p>
        )}
      </header>

      {/* Summary / Objective */}
      {summary && (
        <section className="harvard-section">
          <h2 className="harvard-section-title">OBJECTIVE</h2>
          <p className="harvard-body-text">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="harvard-section">
          <h2 className="harvard-section-title">EDUCATION</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="harvard-item">
              <div className="harvard-item-row">
                <strong className="harvard-role">{edu.degree || 'Degree'}</strong>
                <span className="harvard-date">
                  {edu.start_date || ''} {edu.end_date ? `– ${edu.end_date}` : ''}
                </span>
              </div>
              <div className="harvard-item-sub">
                <span className="harvard-company">{edu.school || 'University'}</span>
                {edu.location && <span className="harvard-loc"> | {edu.location}</span>}
              </div>
              {edu.description && (
                <ul className="harvard-bullets">
                  <li>{edu.description}</li>
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Work Experience */}
      {experience.length > 0 && (
        <section className="harvard-section">
          <h2 className="harvard-section-title">WORK EXPERIENCE</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="harvard-item">
              <div className="harvard-item-row">
                <strong className="harvard-role">{exp.job_title || 'Position Title'}</strong>
                <span className="harvard-date">
                  {exp.start_date || 'Start'} – {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              <div className="harvard-item-sub">
                <span className="harvard-company">{exp.company || 'Company Name'}</span>
                {exp.location && <span className="harvard-loc"> — {exp.location}</span>}
              </div>
              {exp.description && <p className="harvard-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="harvard-bullets">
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
        <section className="harvard-section">
          <h2 className="harvard-section-title">PROJECTS</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="harvard-item">
              <div className="harvard-item-row">
                <strong className="harvard-role">
                  <em>{proj.project_name || 'Project Name'}</em>
                  {proj.role ? ` (${proj.role})` : ''}
                </strong>
                {proj.project_url && <span className="harvard-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && (
                <div className="harvard-item-sub">
                  <em>Technologies: {proj.technologies}</em>
                </div>
              )}
              {proj.description && (
                <ul className="harvard-bullets">
                  <li>{proj.description}</li>
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Technical Skills */}
      {skills.length > 0 && (
        <section className="harvard-section">
          <h2 className="harvard-section-title">TECHNICAL SKILLS</h2>
          <div className="harvard-skills-block">
            <p className="harvard-skills-line">
              <strong>Technologies: </strong>
              {skills.map((s) => (typeof s === 'object' ? s.name : s)).filter(Boolean).join(', ')}
            </p>
            {languages.length > 0 && (
              <p className="harvard-skills-line">
                <strong>Languages: </strong>
                {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join(', ')}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="harvard-section">
          <h2 className="harvard-section-title">CERTIFICATIONS</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="harvard-item-row" style={{ marginBottom: '2px' }}>
              <span className="harvard-cert-text">
                <strong>{cert.certification_name || 'Certification'}</strong>
                {cert.issuing_organization && ` — ${cert.issuing_organization}`}
              </span>
              <span className="harvard-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages (if skills not shown or separately) */}
      {languages.length > 0 && skills.length === 0 && (
        <section className="harvard-section">
          <h2 className="harvard-section-title">LANGUAGES</h2>
          <p className="harvard-skills-line">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join(' • ')}
          </p>
        </section>
      )}
    </div>
  )
}
