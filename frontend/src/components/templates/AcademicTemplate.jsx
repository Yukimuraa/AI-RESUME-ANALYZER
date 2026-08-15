import React from 'react'

export default function AcademicTemplate({ data, resumeData, isPreview = false }) {
  const d = resumeData || data || {}
  const p = d.personal_info || {}
  const summary = d.summary || ''
  const skills = Array.isArray(d.skills) ? d.skills : []
  const experience = Array.isArray(d.experience) ? d.experience : []
  const education = Array.isArray(d.education) ? d.education : []
  const projects = Array.isArray(d.projects) ? d.projects : []
  const certifications = Array.isArray(d.certifications) ? d.certifications : []
  const languages = Array.isArray(d.languages) ? d.languages : []

  const fullName = `${p.first_name || ''} ${p.last_name || ''}`.trim() || 'Curriculum Vitae'
  const contactParts = [
    [p.address, p.city, p.country].filter(Boolean).join(', '),
    p.phone,
    p.email,
    p.linkedin,
    p.portfolio,
  ].filter(Boolean)

  return (
    <div className={`resume-sheet template-academic ${isPreview ? 'is-preview' : ''}`}>
      {/* Academic Header */}
      <header className="acad-header">
        <h1 className="acad-name">{fullName}</h1>
        {p.professional_title && <p className="acad-title">{p.professional_title}</p>}
        {contactParts.length > 0 && (
          <p className="acad-contact">
            {contactParts.map((item, idx) => (
              <span key={idx}>
                {idx > 0 && <span className="acad-sep"> • </span>}
                {item}
              </span>
            ))}
          </p>
        )}
      </header>

      {/* Research Interests / Summary */}
      {summary && (
        <section className="acad-section">
          <h2 className="acad-section-title">Research Interests &amp; Summary</h2>
          <p className="acad-body-text">{summary}</p>
        </section>
      )}

      {/* Education (Top priority for Academic CV) */}
      {education.length > 0 && (
        <section className="acad-section">
          <h2 className="acad-section-title">Education</h2>
          {education.map((edu, idx) => (
            <div key={edu.id || idx} className="acad-item">
              <div className="acad-item-header">
                <div>
                  <strong className="acad-role">{edu.degree || 'Degree'}</strong>
                  <span className="acad-school">, {edu.school || 'University'}</span>
                  {edu.location && <span className="acad-loc"> — {edu.location}</span>}
                </div>
                <span className="acad-date">{edu.start_date || ''} {edu.end_date ? `– ${edu.end_date}` : ''}</span>
              </div>
              {edu.description && <p className="acad-desc">{edu.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Academic & Professional Appointments */}
      {experience.length > 0 && (
        <section className="acad-section">
          <h2 className="acad-section-title">Academic Appointments &amp; Experience</h2>
          {experience.map((exp, idx) => (
            <div key={exp.id || idx} className="acad-item">
              <div className="acad-item-header">
                <div>
                  <strong className="acad-role">{exp.job_title || 'Appointment'}</strong>
                  <span className="acad-school">, {exp.company || 'Institution'}</span>
                  {exp.location && <span className="acad-loc"> — {exp.location}</span>}
                </div>
                <span className="acad-date">
                  {exp.start_date || 'Start'} – {exp.currently_working ? 'Present' : exp.end_date || 'End'}
                </span>
              </div>
              {exp.description && <p className="acad-desc">{exp.description}</p>}
              {exp.achievements && (
                <ul className="acad-bullets">
                  {exp.achievements.split('\n').filter(Boolean).map((ach, i) => (
                    <li key={i}>{ach.replace(/^[•\-\*]\s*/, '')}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Research & Publications / Projects */}
      {projects.length > 0 && (
        <section className="acad-section">
          <h2 className="acad-section-title">Research Projects &amp; Publications</h2>
          {projects.map((proj, idx) => (
            <div key={proj.id || idx} className="acad-item">
              <div className="acad-item-header">
                <div>
                  <strong className="acad-role">{proj.project_name || 'Research Paper'}</strong>
                  {proj.role && <span className="acad-school"> ({proj.role})</span>}
                </div>
                {proj.project_url && <span className="acad-date">{proj.project_url}</span>}
              </div>
              {proj.technologies && <p className="acad-tech"><em>Methodology:</em> {proj.technologies}</p>}
              {proj.description && <p className="acad-desc">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Scholarly Skills & Methodologies */}
      {skills.length > 0 && (
        <section className="acad-section">
          <h2 className="acad-section-title">Methodologies &amp; Technical Skills</h2>
          <p className="acad-skills-text">
            {skills.map((s) => (typeof s === 'object' ? s.name : s)).filter(Boolean).join(' • ')}
          </p>
        </section>
      )}

      {/* Certifications & Fellowships */}
      {certifications.length > 0 && (
        <section className="acad-section">
          <h2 className="acad-section-title">Fellowships, Honors &amp; Certifications</h2>
          {certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="acad-cert-row">
              <span>
                <strong>{cert.certification_name || 'Fellowship / Award'}</strong>
                {cert.issuing_organization && ` — ${cert.issuing_organization}`}
              </span>
              <span className="acad-date">{cert.issue_date || ''}</span>
            </div>
          ))}
        </section>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <section className="acad-section">
          <h2 className="acad-section-title">Languages</h2>
          <p className="acad-body-text">
            {languages.map((l) => (typeof l === 'object' ? `${l.language} (${l.proficiency || 'Proficient'})` : l)).join(' • ')}
          </p>
        </section>
      )}
    </div>
  )
}
