import React from 'react'

export default function ATSModernTemplate({ data, resumeData, isPreview = false }) {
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
    <div className={`resume-sheet template-ats-modern ${isPreview ? 'is-preview' : ''}`}>
      {/* Header */}
      <header className="modern-header">
        <h1 className="modern-name">{fullName}</h1>
        {p.professional_title && <p className="modern-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <div className="modern-contact-bar">
            {contactParts.map((item, idx) => (
              <span key={idx} className="modern-contact-item">{item}</span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="modern-section">
          <h2 className="modern-section-title">
            <span className="modern-title-text">Professional Summary</span>
            <span className="modern-title-line" />
          </h2>
          <p className="modern-body-text">{summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="modern-section">
          <h2 className="modern-section-title">
            <span className="modern-title-text">Core Competencies &amp; Skills</span>
            <span className="modern-title-line" />
          </h2>
          <div className="modern-skills-grid">
            {skills.map((s, idx) => {
              const name = typeof s === 'object' ? s.name : s
              return (
                <span key={idx} className="modern-skill-pill">{name}</span>
              )
            })}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="modern-section">
          <h2 className="modern-section-title">
            <span className="modern-title-text">Work Experience</span>
            <span className="modern-title-line" />
          </h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="modern-item">
              <div className="modern-item-header">
                <div>
                  <h3 className="modern-item-title">{exp.job_title || 'Position Title'}</h3>
                  <span className="modern-item-company">{exp.company || 'Company Name'}</span>
                  {exp.location && <span className="modern-item-loc"> • {exp.location}</span>}
                </div>
                <span className="modern-date-badge">
                  {exp.start_date || 'Start Date'} - {exp.currently_working ? 'Present' : exp.end_date || 'End Date'}
                </span>
              </div>
              {exp.description && <p className="modern-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="modern-bullets">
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
        <section className="modern-section">
          <h2 className="modern-section-title">
            <span className="modern-title-text">Education</span>
            <span className="modern-title-line" />
          </h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="modern-item">
              <div className="modern-item-header">
                <div>
                  <h3 className="modern-item-title">{edu.degree || 'Degree / Qualification'}</h3>
                  <span className="modern-item-company">{edu.school || 'University'}</span>
                  {edu.location && <span className="modern-item-loc"> • {edu.location}</span>}
                </div>
                <span className="modern-date-badge">
                  {edu.start_date || ''} {edu.end_date ? `- ${edu.end_date}` : ''}
                </span>
              </div>
              {edu.description && <p className="modern-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="modern-section">
          <h2 className="modern-section-title">
            <span className="modern-title-text">Key Projects</span>
            <span className="modern-title-line" />
          </h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="modern-item">
              <div className="modern-item-header">
                <h3 className="modern-item-title">
                  {proj.project_name || 'Project Name'}
                  {proj.role ? <span className="modern-role-sub"> — {proj.role}</span> : ''}
                </h3>
                {proj.project_url && <span className="modern-date-badge">{proj.project_url}</span>}
              </div>
              {proj.technologies && (
                <p className="modern-tech-line">
                  <strong>Stack:</strong> {proj.technologies}
                </p>
              )}
              {proj.description && <p className="modern-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="modern-section">
          <h2 className="modern-section-title">
            <span className="modern-title-text">Certifications</span>
            <span className="modern-title-line" />
          </h2>
          <div className="modern-cert-list">
            {certifications.map((cert, idx) => (
              <div key={cert.id || idx} className="modern-cert-row">
                <span>
                  <strong>{cert.certification_name || 'Certification'}</strong>
                  {cert.issuing_organization ? ` (${cert.issuing_organization})` : ''}
                </span>
                <span className="modern-date-text">{cert.issue_date || ''}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="modern-section">
          <h2 className="modern-section-title">
            <span className="modern-title-text">Languages</span>
            <span className="modern-title-line" />
          </h2>
          <div className="modern-skills-grid">
            {languages.map((l, idx) => {
              const text = typeof l === 'object' ? `${l.language} — ${l.proficiency || 'Proficient'}` : l
              return <span key={idx} className="modern-skill-pill">{text}</span>
            })}
          </div>
        </section>
      )}
    </div>
  )
}
