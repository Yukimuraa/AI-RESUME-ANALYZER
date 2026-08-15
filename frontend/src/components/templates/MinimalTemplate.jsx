import React from 'react'

export default function MinimalTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'Morgan Taylor'
  const contactParts = [
    [p.address, p.city, p.country].filter(Boolean).join(', ') || p.city || '',
    p.phone,
    p.email,
    p.linkedin,
    p.github,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-minimal ${isPreview ? 'is-preview' : ''}`}>
      {/* Header */}
      <header className="minimal-header">
        <h1 className="minimal-name">{fullName}</h1>
        {p.professional_title && <p className="minimal-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <div className="minimal-contact">
            {contactParts.map((item, idx) => (
              <span key={idx} className="minimal-contact-tag">
                {idx > 0 && <span className="minimal-sep"> • </span>}
                {item}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="minimal-section">
          <h2 className="minimal-heading">About</h2>
          <p className="minimal-text">{summary}</p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="minimal-section">
          <h2 className="minimal-heading">Education</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="minimal-block">
              <div className="minimal-block-head">
                <div>
                  <span className="minimal-role">{edu.degree || 'Degree'}</span>
                  <span className="minimal-company"> — {edu.school || 'School'}</span>
                  {edu.location && <span className="minimal-loc">, {edu.location}</span>}
                </div>
                <span className="minimal-date">
                  {edu.start_date || ''} {edu.end_date ? `— ${edu.end_date}` : ''}
                </span>
              </div>
              {edu.description && <p className="minimal-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="minimal-section">
          <h2 className="minimal-heading">Experience</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="minimal-block">
              <div className="minimal-block-head">
                <div>
                  <span className="minimal-role">{exp.job_title || 'Role'}</span>
                  <span className="minimal-company"> @ {exp.company || 'Company'}</span>
                  {exp.location && <span className="minimal-loc"> — {exp.location}</span>}
                </div>
                <span className="minimal-date">
                  {exp.start_date || 'Start'} — {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="minimal-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="minimal-list">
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
        <section className="minimal-section">
          <h2 className="minimal-heading">Skills</h2>
          <p className="minimal-skills-line">
            {skills.map((s) => (typeof s === 'object' ? s.name : s)).filter(Boolean).join('  /  ')}
          </p>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="minimal-section">
          <h2 className="minimal-heading">Projects</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="minimal-block">
              <div className="minimal-block-head">
                <span className="minimal-role">
                  {proj.project_name || 'Project'}
                  {proj.role ? ` (${proj.role})` : ''}
                </span>
                {proj.project_url && <span className="minimal-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && <p className="minimal-tech">Stack: {proj.technologies}</p>}
              {proj.description && <p className="minimal-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="minimal-section">
          <h2 className="minimal-heading">Certifications</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="minimal-block-head" style={{ marginBottom: '2px' }}>
              <span className="minimal-cert-title">
                <strong>{cert.certification_name || 'Certification'}</strong>
                {cert.issuing_organization && <span className="minimal-cert-issuer"> — {cert.issuing_organization}</span>}
              </span>
              <span className="minimal-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="minimal-section">
          <h2 className="minimal-heading">Languages</h2>
          <p className="minimal-lang-line">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} — ${l.proficiency || 'Proficient'}` : l)).join('  •  ')}
          </p>
        </section>
      )}
    </div>
  )
}
