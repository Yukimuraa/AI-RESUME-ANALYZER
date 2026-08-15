import React from 'react'

export default function SimpleProfessionalTemplate({ data, resumeData, isPreview = false }) {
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
    p.github,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-simple-professional ${isPreview ? 'is-preview' : ''}`}>
      {/* Simple Professional Header */}
      <header className="simple-header">
        <h1 className="simple-name">{fullName}</h1>
        {p.professional_title && <p className="simple-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <p className="simple-contact">
            {contactParts.map((item, idx) => (
              <span key={idx}>
                {idx > 0 && <span className="simple-sep"> | </span>}
                {item}
              </span>
            ))}
          </p>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="simple-section">
          <h2 className="simple-section-title">SUMMARY</h2>
          <p className="simple-body-text">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="simple-section">
          <h2 className="simple-section-title">EXPERIENCE</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="simple-item">
              <div className="simple-item-header">
                <div>
                  <strong className="simple-role">{exp.job_title || 'Position Title'}</strong>
                  <span className="simple-company"> — {exp.company || 'Company'}</span>
                  {exp.location && <span className="simple-loc">, {exp.location}</span>}
                </div>
                <span className="simple-date">
                  {exp.start_date || 'Start'} - {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="simple-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="simple-bullets">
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
        <section className="simple-section">
          <h2 className="simple-section-title">EDUCATION</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="simple-item">
              <div className="simple-item-header">
                <div>
                  <strong className="simple-role">{edu.degree || 'Degree'}</strong>
                  <span className="simple-company"> — {edu.school || 'University'}</span>
                  {edu.location && <span className="simple-loc">, {edu.location}</span>}
                </div>
                <span className="simple-date">{edu.start_date || ''} {edu.end_date ? `- ${edu.end_date}` : ''}</span>
              </div>
              {edu.description && <p className="simple-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="simple-section">
          <h2 className="simple-section-title">SKILLS</h2>
          <p className="simple-skills-text">
            {skills.map((s) => (typeof s === 'object' ? s.name : s)).filter(Boolean).join(' • ')}
          </p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="simple-section">
          <h2 className="simple-section-title">PROJECTS</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="simple-item">
              <div className="simple-item-header">
                <div>
                  <strong className="simple-role">{proj.project_name || 'Project'}</strong>
                  {proj.role && <span className="simple-company"> ({proj.role})</span>}
                </div>
                {proj.project_url && <span className="simple-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && <p className="simple-tech"><strong>Tools:</strong> {proj.technologies}</p>}
              {proj.description && <p className="simple-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="simple-section">
          <h2 className="simple-section-title">CERTIFICATIONS</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="simple-cert-row">
              <span>
                <strong>{cert.certification_name || 'Certification'}</strong>
                {cert.issuing_organization && ` — ${cert.issuing_organization}`}
              </span>
              <span className="simple-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="simple-section">
          <h2 className="simple-section-title">LANGUAGES</h2>
          <p className="simple-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join(' • ')}
          </p>
        </section>
      )}
    </div>
  )
}
