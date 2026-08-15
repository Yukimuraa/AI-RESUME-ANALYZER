import React from 'react'

export default function CreativeTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'Creative Professional'
  const contactParts = [
    [p.address, p.city, p.country].filter(Boolean).join(', '),
    p.phone,
    p.email,
    p.portfolio,
    p.linkedin,
    p.github,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-creative ${isPreview ? 'is-preview' : ''}`}>
      {/* Creative Header */}
      <header className="creative-header">
        <div className="creative-badge-accent" />
        <div>
          <h1 className="creative-name">{fullName}</h1>
          {p.professional_title && <p className="creative-title">{p.professional_title}</p>}
        </div>
        {contactParts.length > 0 && (
          <div className="creative-contact-pills">
            {contactParts.map((item, idx) => (
              <span key={idx} className="creative-pill">{item}</span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="creative-section">
          <h2 className="creative-section-title">ABOUT ME</h2>
          <p className="creative-body-text">{summary}</p>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="creative-section">
          <h2 className="creative-section-title">SKILLS &amp; TOOLS</h2>
          <div className="creative-skills-wrap">
            {skills.map((s, idx) => {
              const name = typeof s === 'object' ? s.name : s
              return (
                <span key={idx} className="creative-skill-tag">{name}</span>
              )
            })}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="creative-section">
          <h2 className="creative-section-title">EXPERIENCE</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="creative-item">
              <div className="creative-item-header">
                <div>
                  <strong className="creative-role">{exp.job_title || 'Role'}</strong>
                  <span className="creative-company"> · {exp.company || 'Studio'}</span>
                  {exp.location && <span className="creative-loc"> ({exp.location})</span>}
                </div>
                <span className="creative-date">
                  {exp.start_date || 'Start'} - {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="creative-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="creative-bullets">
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
        <section className="creative-section">
          <h2 className="creative-section-title">PORTFOLIO &amp; PROJECTS</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="creative-item">
              <div className="creative-item-header">
                <div>
                  <strong className="creative-role">{proj.project_name || 'Project'}</strong>
                  {proj.role && <span className="creative-company"> ({proj.role})</span>}
                </div>
                {proj.project_url && <span className="creative-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && <p className="creative-tech"><strong>Tools:</strong> {proj.technologies}</p>}
              {proj.description && <p className="creative-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="creative-section">
          <h2 className="creative-section-title">EDUCATION</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="creative-item">
              <div className="creative-item-header">
                <div>
                  <strong className="creative-role">{edu.degree || 'Degree'}</strong>
                  <span className="creative-company"> — {edu.school || 'Design School'}</span>
                </div>
                <span className="creative-date">{edu.start_date || ''} {edu.end_date ? `- ${edu.end_date}` : ''}</span>
              </div>
              {edu.description && <p className="creative-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="creative-section">
          <h2 className="creative-section-title">AWARDS &amp; RECOGNITION</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="creative-cert-row">
              <span>
                <strong>{cert.certification_name || 'Award'}</strong>
                {cert.issuing_organization && ` — ${cert.issuing_organization}`}
              </span>
              <span className="creative-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="creative-section">
          <h2 className="creative-section-title">LANGUAGES</h2>
          <p className="creative-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Fluent'})` : l)).join('  •  ')}
          </p>
        </section>
      )}
    </div>
  )
}
