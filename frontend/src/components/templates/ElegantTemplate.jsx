import React from 'react'

export default function ElegantTemplate({ data, resumeData, isPreview = false }) {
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
    [p.address, p.city, p.country].filter(Boolean).join(', '),
    p.phone,
    p.email,
    p.linkedin,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-elegant ${isPreview ? 'is-preview' : ''}`}>
      {/* Centered Elegant Header */}
      <header className="elegant-header">
        <h1 className="elegant-name">{fullName}</h1>
        {p.professional_title && <p className="elegant-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <div className="elegant-contact">
            {contactParts.map((item, idx) => (
              <span key={idx} className="elegant-contact-item">
                {idx > 0 && <span className="elegant-dot"> ✦ </span>}
                {item}
              </span>
            ))}
          </div>
        )}
        <div className="elegant-header-rule" />
      </header>

      {/* Profile / Summary */}
      {summary && (
        <section className="elegant-section">
          <h2 className="elegant-section-title"><span>Professional Profile</span></h2>
          <p className="elegant-body-text">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="elegant-section">
          <h2 className="elegant-section-title"><span>Career Experience</span></h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="elegant-item">
              <div className="elegant-item-header">
                <div>
                  <strong className="elegant-role">{exp.job_title || 'Position Title'}</strong>
                  <span className="elegant-company">, {exp.company || 'Company'}</span>
                  {exp.location && <span className="elegant-loc"> — {exp.location}</span>}
                </div>
                <span className="elegant-date">
                  {exp.start_date || 'Start'} – {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="elegant-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="elegant-bullets">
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
        <section className="elegant-section">
          <h2 className="elegant-section-title"><span>Academic Background</span></h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="elegant-item">
              <div className="elegant-item-header">
                <div>
                  <strong className="elegant-role">{edu.degree || 'Degree'}</strong>
                  <span className="elegant-company">, {edu.school || 'University'}</span>
                  {edu.location && <span className="elegant-loc"> — {edu.location}</span>}
                </div>
                <span className="elegant-date">{edu.start_date || ''} {edu.end_date ? `– ${edu.end_date}` : ''}</span>
              </div>
              {edu.description && <p className="elegant-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="elegant-section">
          <h2 className="elegant-section-title"><span>Core Competencies</span></h2>
          <p className="elegant-skills-text">
            {skills.map((s) => (typeof s === 'object' ? s.name : s)).filter(Boolean).join('  •  ')}
          </p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="elegant-section">
          <h2 className="elegant-section-title"><span>Key Projects &amp; Initiatives</span></h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="elegant-item">
              <div className="elegant-item-header">
                <strong className="elegant-role">
                  {proj.project_name || 'Project'}
                  {proj.role ? ` (${proj.role})` : ''}
                </strong>
                {proj.project_url && <span className="elegant-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && <p className="elegant-tech"><em>Focus:</em> {proj.technologies}</p>}
              {proj.description && <p className="elegant-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="elegant-section">
          <h2 className="elegant-section-title"><span>Honors &amp; Certifications</span></h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="elegant-cert-row">
              <span>
                <strong>{cert.certification_name || 'Certification'}</strong>
                {cert.issuing_organization && ` — ${cert.issuing_organization}`}
              </span>
              <span className="elegant-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="elegant-section">
          <h2 className="elegant-section-title"><span>Languages</span></h2>
          <p className="elegant-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Proficient'})` : l)).join('  •  ')}
          </p>
        </section>
      )}
    </div>
  )
}
