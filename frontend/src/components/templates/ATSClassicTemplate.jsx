import React from 'react'

export default function ATSClassicTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'JOEMARIE DAMASING'
  const contactParts = [
    [p.address, p.city, p.country].filter(Boolean).join(', '),
    p.phone,
    p.email,
    p.linkedin,
    p.github,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-ats-classic ${isPreview ? 'is-preview' : ''}`}>
      {/* Header */}
      <header className="classic-header">
        <h1 className="classic-name">{fullName}</h1>
        {p.professional_title && <p className="classic-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <p className="classic-contact">
            {contactParts.map((item, idx) => (
              <span key={idx}>
                {idx > 0 && <span className="sep"> | </span>}
                {item}
              </span>
            ))}
          </p>
        )}
      </header>

      <hr className="classic-main-divider" />

      {/* Summary / Objective */}
      {summary && (
        <section className="classic-section">
          <h2 className="classic-section-title">OBJECTIVE</h2>
          <p className="classic-body-text">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">EDUCATION</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="classic-item">
              <div className="classic-item-row">
                <strong className="classic-role">{edu.degree || 'Degree / Major'}</strong>
                <span className="classic-date">
                  {edu.start_date || ''} {edu.end_date ? `- ${edu.end_date}` : ''}
                </span>
              </div>
              <div className="classic-item-sub">
                <span className="classic-company">{edu.school || 'School / University'}</span>
                {edu.location && <span className="classic-loc"> — {edu.location}</span>}
              </div>
              {edu.description && <p className="classic-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Work Experience */}
      {experience.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">WORK EXPERIENCE</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="classic-item">
              <div className="classic-item-row">
                <strong className="classic-role">{exp.job_title || 'Position Title'}</strong>
                <span className="classic-date">
                  {exp.start_date || 'Start Date'} - {exp.currently_working ? 'Present' : exp.end_date || 'End Date'}
                </span>
              </div>
              <div className="classic-item-sub">
                <span className="classic-company">{exp.company || 'Company Name'}</span>
                {exp.location && <span className="classic-loc"> — {exp.location}</span>}
              </div>
              {exp.description && <p className="classic-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="classic-bullets">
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
        <section className="classic-section">
          <h2 className="classic-section-title">SKILLS</h2>
          <p className="classic-skills-text">
            {skills.map((s) => (typeof s === 'object' ? s.name : s)).filter(Boolean).join(', ')}
          </p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">PROJECTS</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="classic-item">
              <div className="classic-item-row">
                <strong className="classic-role">
                  {proj.project_name || 'Project Name'}
                  {proj.role ? ` (${proj.role})` : ''}
                </strong>
                {proj.project_url && <span className="classic-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && (
                <div className="classic-item-sub">
                  <em>Technologies: {proj.technologies}</em>
                </div>
              )}
              {proj.description && <p className="classic-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">CERTIFICATIONS</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="classic-item-row" style={{ marginBottom: '4px' }}>
              <span className="classic-role">
                <strong>{cert.certification_name || 'Certification Name'}</strong>
                {cert.issuing_organization ? ` — ${cert.issuing_organization}` : ''}
              </span>
              <span className="classic-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="classic-section">
          <h2 className="classic-section-title">LANGUAGES</h2>
          <p className="classic-skills-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join(' • ')}
          </p>
        </section>
      )}
    </div>
  )
}
