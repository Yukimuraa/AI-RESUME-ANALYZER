import React from 'react'

export default function FreshGraduateTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'Fresh Graduate'
  const contactParts = [
    [p.address, p.city, p.country].filter(Boolean).join(', '),
    p.phone,
    p.email,
    p.linkedin,
    p.github,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-fresh-graduate ${isPreview ? 'is-preview' : ''}`}>
      {/* Graduate Header */}
      <header className="grad-header">
        <h1 className="grad-name">{fullName}</h1>
        {p.professional_title && <p className="grad-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <div className="grad-contact-bar">
            {contactParts.map((item, idx) => (
              <span key={idx} className="grad-contact-item">
                {idx > 0 && <span className="grad-sep"> • </span>}
                {item}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Career Objective */}
      {summary && (
        <section className="grad-section">
          <h2 className="grad-section-title">CAREER OBJECTIVE</h2>
          <p className="grad-body-text">{summary}</p>
        </section>
      )}

      {/* Education (Prominently placed at top for fresh grads) */}
      {education.length > 0 && (
        <section className="grad-section">
          <h2 className="grad-section-title">EDUCATION</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="grad-item">
              <div className="grad-item-header">
                <div>
                  <strong className="grad-role">{edu.degree || 'Degree / Major'}</strong>
                  <span className="grad-school"> — {edu.school || 'University'}</span>
                  {edu.location && <span className="grad-loc"> ({edu.location})</span>}
                </div>
                <span className="grad-date">{edu.start_date || ''} {edu.end_date ? `– ${edu.end_date}` : ''}</span>
              </div>
              {edu.description && <p className="grad-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="grad-section">
          <h2 className="grad-section-title">SKILLS &amp; COMPETENCIES</h2>
          <div className="grad-skills-grid">
            {skills.map((s, idx) => {
              const name = typeof s === 'object' ? s.name : s
              return (
                <span key={idx} className="grad-skill-badge">{name}</span>
              )
            })}
          </div>
        </section>
      )}

      {/* Academic & Personal Projects */}
      {projects.length > 0 && (
        <section className="grad-section">
          <h2 className="grad-section-title">ACADEMIC &amp; CAPSTONE PROJECTS</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="grad-item">
              <div className="grad-item-header">
                <div>
                  <strong className="grad-role">{proj.project_name || 'Project'}</strong>
                  {proj.role && <span className="grad-school"> ({proj.role})</span>}
                </div>
                {proj.project_url && <span className="grad-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && <p className="grad-tech"><em>Technologies:</em> {proj.technologies}</p>}
              {proj.description && <p className="grad-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Work Experience & Internships */}
      {experience.length > 0 && (
        <section className="grad-section">
          <h2 className="grad-section-title">INTERNSHIPS &amp; WORK EXPERIENCE</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="grad-item">
              <div className="grad-item-header">
                <div>
                  <strong className="grad-role">{exp.job_title || 'Position'}</strong>
                  <span className="grad-school"> — {exp.company || 'Company'}</span>
                  {exp.location && <span className="grad-loc"> ({exp.location})</span>}
                </div>
                <span className="grad-date">
                  {exp.start_date || 'Start'} – {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="grad-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="grad-bullets">
                  {exp.achievements.split('\n').filter(Boolean).map((ach, i) => (
                    <li key={i}>{ach.replace(/^[•\-\*]\s*/, '')}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="grad-section">
          <h2 className="grad-section-title">CERTIFICATIONS &amp; TRAININGS</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="grad-cert-row">
              <span>
                <strong>{cert.certification_name || 'Certification'}</strong>
                {cert.issuing_organization && ` — ${cert.issuing_organization}`}
              </span>
              <span className="grad-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="grad-section">
          <h2 className="grad-section-title">LANGUAGES</h2>
          <p className="grad-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join(' • ')}
          </p>
        </section>
      )}
    </div>
  )
}
