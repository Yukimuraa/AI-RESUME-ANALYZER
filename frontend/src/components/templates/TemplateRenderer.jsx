import React from 'react'
import ATSClassicTemplate from './ATSClassicTemplate'
import ATSModernTemplate from './ATSModernTemplate'
import ProfessionalTemplate from './ProfessionalTemplate'
import MinimalTemplate from './MinimalTemplate'
import ExecutiveTemplate from './ExecutiveTemplate'
import ElegantTemplate from './ElegantTemplate'
import CorporateTemplate from './CorporateTemplate'
import TechDeveloperTemplate from './TechDeveloperTemplate'
import FreshGraduateTemplate from './FreshGraduateTemplate'
import CreativeTemplate from './CreativeTemplate'
import AcademicTemplate from './AcademicTemplate'
import SimpleProfessionalTemplate from './SimpleProfessionalTemplate'

export const TEMPLATES = [
  {
    id: 'ats_classic',
    name: 'ATS Classic',
    description: 'Traditional single-column layout strictly optimized for Applicant Tracking Systems with classic typography.',
    badge: 'ATS-Friendly',
    category: 'ats_friendly',
    recommended: true,
    popular: true,
  },
  {
    id: 'ats_modern',
    name: 'ATS Modern',
    description: 'Modern clean single-column layout with sleek headings, stylish tag pills, and high ATS readability.',
    badge: 'ATS-Friendly',
    category: 'ats_friendly',
    recommended: false,
    popular: true,
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Executive corporate appearance with crisp structural hierarchy, ideal for mid-level and senior roles.',
    badge: 'ATS-Friendly',
    category: 'professional',
    recommended: false,
    popular: false,
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Ultra-clean layout with generous whitespace, large readable headers, and distraction-free typography.',
    badge: 'ATS-Friendly',
    category: 'professional',
    recommended: false,
    popular: false,
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Premium corporate layout with dark header banner, leadership competencies, and executive summary emphasis.',
    badge: 'ATS-Friendly',
    category: 'professional',
    recommended: false,
    popular: false,
  },
  {
    id: 'elegant',
    name: 'Elegant',
    description: 'Refined serif typography with subtle geometric divider accents for an elevated professional presentation.',
    badge: 'ATS-Friendly',
    category: 'professional',
    recommended: false,
    popular: false,
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Structured corporate style tailored for business, finance, management, and administrative positions.',
    badge: 'ATS-Friendly',
    category: 'professional',
    recommended: false,
    popular: false,
  },
  {
    id: 'tech_developer',
    name: 'Tech Developer',
    description: 'Designed for software engineers and IT professionals with prioritized tech stacks and project highlights.',
    badge: 'ATS-Friendly',
    category: 'tech',
    recommended: false,
    popular: false,
  },
  {
    id: 'fresh_graduate',
    name: 'Fresh Graduate',
    description: 'Tailored for students and entry-level job seekers with Education and Academic Projects prominently placed first.',
    badge: 'ATS-Friendly',
    category: 'graduate',
    recommended: false,
    popular: true,
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Modern styling with subtle emerald accent headers and pill tags while remaining 100% ATS machine-readable.',
    badge: 'ATS-Friendly',
    category: 'creative',
    recommended: false,
    popular: false,
  },
  {
    id: 'academic',
    name: 'Academic',
    description: 'Formal CV structure prioritizing academic degrees, research publications, teaching appointments, and fellowships.',
    badge: 'ATS-Friendly',
    category: 'academic',
    recommended: false,
    popular: false,
  },
  {
    id: 'simple_professional',
    name: 'Simple Professional',
    description: 'Direct, straightforward formatting designed for maximum scanning speed across any industry.',
    badge: 'ATS-Friendly',
    category: 'professional',
    recommended: false,
    popular: false,
  },
]

export default function TemplateRenderer({ template = 'ats_classic', data = {}, resumeData, isPreview = false }) {
  const d = resumeData || data || {}

  switch (template) {
    case 'ats_modern':
      return <ATSModernTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'professional':
      return <ProfessionalTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'minimal':
      return <MinimalTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'executive':
      return <ExecutiveTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'elegant':
      return <ElegantTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'corporate':
      return <CorporateTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'tech_developer':
      return <TechDeveloperTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'fresh_graduate':
      return <FreshGraduateTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'creative':
      return <CreativeTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'academic':
      return <AcademicTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'simple_professional':
      return <SimpleProfessionalTemplate data={d} resumeData={d} isPreview={isPreview} />
    case 'ats_classic':
    default:
      return <ATSClassicTemplate data={d} resumeData={d} isPreview={isPreview} />
  }
}
