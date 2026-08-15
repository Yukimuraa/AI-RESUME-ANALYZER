// Fictional sample candidates for each template preview
// Ensures template previews show realistic, diverse candidate data without user PII

export const TEMPLATE_SAMPLES = {
  ats_classic: {
    personal_info: {
      first_name: 'Alex',
      last_name: 'Morgan',
      professional_title: 'Information Technology Specialist',
      email: 'alex.morgan@example.com',
      phone: '+1 (555) 123-4567',
      address: '742 Evergreen Terrace',
      city: 'Austin',
      country: 'TX',
      linkedin: 'linkedin.com/in/alexmorgan-it',
      github: 'github.com/alexmorgan',
    },
    summary: 'Proactive and results-driven IT Specialist with 5+ years of experience optimizing enterprise systems, network infrastructure, and database operations.',
    education: [
      {
        degree: 'Bachelor of Science in Information Technology',
        school: 'University of Texas at Austin',
        location: 'Austin, TX',
        start_date: '2016',
        end_date: '2020',
      },
    ],
    experience: [
      {
        job_title: 'Senior Systems Administrator',
        company: 'Apex Cloud Solutions',
        location: 'Austin, TX',
        start_date: '2022',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Managed 120+ virtual servers, achieving 99.98% uptime across enterprise cloud services.\n• Implemented automated backup protocols, reducing disaster recovery turnaround by 45%.',
      },
      {
        job_title: 'IT Support Engineer',
        company: 'Vanguard Technologies',
        location: 'Austin, TX',
        start_date: '2020',
        end_date: '2022',
        currently_working: false,
        achievements: '• Resolved 1,500+ tier-2/3 support tickets with 98% positive client satisfaction rating.',
      },
    ],
    skills: [
      'Cloud Architecture (AWS)',
      'Linux / Bash',
      'Python',
      'SQL / PostgreSQL',
      'Network Security',
      'Docker & CI/CD',
    ],
    projects: [
      {
        project_name: 'Automated Infrastructure Deployment',
        role: 'Lead Architect',
        technologies: 'Terraform, AWS, Ansible',
        description: 'Designed automated infrastructure scripts deploying scalable multi-region microservices.',
      },
    ],
    certifications: [
      {
        certification_name: 'AWS Certified Solutions Architect – Associate',
        issuing_organization: 'Amazon Web Services',
        issue_date: '2023',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Conversational' },
    ],
  },

  ats_modern: {
    personal_info: {
      first_name: 'Jordan',
      last_name: 'Lee',
      professional_title: 'Full Stack Developer',
      email: 'jordan.lee@example.com',
      phone: '+1 (555) 234-5678',
      city: 'Seattle',
      country: 'WA',
      linkedin: 'linkedin.com/in/jordanlee-dev',
      github: 'github.com/jordanlee',
    },
    summary: 'Full Stack Engineer with 4+ years of expertise in TypeScript, React, and Node.js microservices. Proven track record delivering responsive web applications.',
    education: [
      {
        degree: 'B.S. in Computer Science',
        school: 'University of Washington',
        location: 'Seattle, WA',
        start_date: '2017',
        end_date: '2021',
      },
    ],
    experience: [
      {
        job_title: 'Senior Software Engineer',
        company: 'Cascade Digital Labs',
        location: 'Seattle, WA',
        start_date: '2022',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Led development of a high-concurrency SaaS dashboard serving 40,000+ daily active users.\n• Decreased page load times by 40% through server-side rendering and Redis caching.',
      },
      {
        job_title: 'Full Stack Developer',
        company: 'Beacon Interactive',
        location: 'Seattle, WA',
        start_date: '2021',
        end_date: '2022',
        currently_working: false,
        achievements: '• Built scalable GraphQL APIs and modern React frontends with automated testing.',
      },
    ],
    skills: [
      'React & Next.js',
      'TypeScript / Node.js',
      'PostgreSQL & Redis',
      'GraphQL & REST APIs',
      'AWS & Docker',
      'Tailwind CSS',
    ],
    projects: [
      {
        project_name: 'Real-Time Analytics Platform',
        role: 'Full Stack Lead',
        technologies: 'React, Node.js, WebSockets, ClickHouse',
        description: 'Engineered real-time telemetry streaming dashboard processing 10M+ events/day.',
      },
    ],
    certifications: [
      {
        certification_name: 'Meta Certified Frontend Developer',
        issuing_organization: 'Meta',
        issue_date: '2023',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Mandarin', proficiency: 'Bilingual' },
    ],
  },

  professional: {
    personal_info: {
      first_name: 'Taylor',
      last_name: 'Anderson',
      professional_title: 'Senior Software Engineer',
      email: 'taylor.anderson@example.com',
      phone: '+1 (555) 345-6789',
      city: 'New York',
      country: 'NY',
      linkedin: 'linkedin.com/in/tayloranderson',
    },
    summary: 'Senior Software Engineer with 6+ years of experience designing robust distributed systems, microservices architectures, and high-throughput transactional backends.',
    education: [
      {
        degree: 'Bachelor of Science in Software Engineering',
        school: 'Columbia University',
        location: 'New York, NY',
        start_date: '2015',
        end_date: '2019',
      },
    ],
    experience: [
      {
        job_title: 'Staff Backend Engineer',
        company: 'Manhattan Fintech Group',
        location: 'New York, NY',
        start_date: '2022',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Architected payment processing pipeline handling $15M+ daily volume with zero data loss.\n• Refactored legacy monolithic services into containerized Go and Python microservices.',
      },
      {
        job_title: 'Software Engineer',
        company: 'Hudson Analytics',
        location: 'New York, NY',
        start_date: '2019',
        end_date: '2022',
        currently_working: false,
        achievements: '• Developed low-latency data pipelines processing millions of market data events.',
      },
    ],
    skills: [
      'Java & Spring Boot',
      'Go & Python',
      'Distributed Systems',
      'Kafka & RabbitMQ',
      'PostgreSQL & MongoDB',
      'Kubernetes & GCP',
    ],
    projects: [
      {
        project_name: 'High-Frequency Order Matching Engine',
        role: 'Lead Architect',
        technologies: 'Go, Kafka, Redis, Docker',
        description: 'Engineered sub-millisecond execution engine for multi-asset trading transactions.',
      },
    ],
    certifications: [
      {
        certification_name: 'Google Professional Cloud Architect',
        issuing_organization: 'Google Cloud',
        issue_date: '2023',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'French', proficiency: 'Professional' },
    ],
  },

  minimal: {
    personal_info: {
      first_name: 'Morgan',
      last_name: 'Taylor',
      professional_title: 'IT & Systems Analyst',
      email: 'morgan.taylor@example.com',
      phone: '+1 (555) 456-7890',
      city: 'Chicago',
      country: 'IL',
      linkedin: 'linkedin.com/in/morgantaylor-it',
    },
    summary: 'Systems Analyst specializing in business process automation, enterprise database optimization, and strategic IT infrastructure modernization.',
    education: [
      {
        degree: 'B.S. in Information Systems Management',
        school: 'University of Illinois at Urbana-Champaign',
        location: 'Champaign, IL',
        start_date: '2017',
        end_date: '2021',
      },
    ],
    experience: [
      {
        job_title: 'Senior Systems Analyst',
        company: 'Midwest Logistics Corp',
        location: 'Chicago, IL',
        start_date: '2022',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Led ERP migration project for 1,200 users, delivered 2 weeks ahead of schedule.\n• Reduced operational software expenditure by $180K annually through workflow consolidation.',
      },
      {
        job_title: 'IT Analyst',
        company: 'Lakeshore Tech Solutions',
        location: 'Chicago, IL',
        start_date: '2021',
        end_date: '2022',
        currently_working: false,
        achievements: '• Automated monthly compliance audit reporting using Python scripts and SQL views.',
      },
    ],
    skills: [
      'Systems Analysis',
      'SQL & Business Intelligence',
      'Python & Scripting',
      'ERP / CRM Systems',
      'Agile / Scrum Master',
      'Data Modeling',
    ],
    projects: [
      {
        project_name: 'Automated Inventory Forecasting',
        role: 'Project Lead',
        technologies: 'Python, Tableau, Snowflake',
        description: 'Designed predictive inventory replenishment model cutting stockouts by 28%.',
      },
    ],
    certifications: [
      {
        certification_name: 'Certified ScrumMaster (CSM)',
        issuing_organization: 'Scrum Alliance',
        issue_date: '2023',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
    ],
  },

  harvard: {
    personal_info: {
      first_name: 'Emily',
      last_name: 'Carter',
      professional_title: 'Information Technology Specialist',
      email: 'emily.carter@example.com',
      phone: '(555) 234-5678',
      city: 'Boston, MA',
      linkedin: 'linkedin.com/in/emilycarter-it',
    },
    summary: 'Dedicated, reliable, and goal-oriented Information Technology specialist seeking to apply technical skills in web development, database management, and cloud architecture to drive organizational success.',
    education: [
      {
        degree: 'Bachelor of Science in Information Technology',
        school: 'Harvard University / Boston Tech',
        location: 'Boston, MA',
        start_date: '2020',
        end_date: '2024',
        description: 'Completed academic training in Information Systems, IT Operations, Web Application Development, and enterprise workflows.',
      },
    ],
    experience: [
      {
        job_title: 'Software Engineer',
        company: 'Example Technology Company',
        location: 'Austin, TX',
        start_date: '2024',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Developed web applications using modern technologies.\n• Collaborated with cross-functional teams.\n• Improved system performance and reliability.',
      },
    ],
    projects: [
      {
        project_name: 'Enterprise Management System',
        role: 'Lead Developer',
        technologies: 'Python, JavaScript, React, SQL',
        description: 'Designed and developed a web-based information system with authentication and database management.',
      },
    ],
    skills: [
      'Python',
      'JavaScript',
      'React',
      'SQL',
      'PHP',
      'Laravel',
    ],
    certifications: [
      {
        certification_name: 'AWS Certified Cloud Practitioner',
        issuing_organization: 'Amazon Web Services',
        issue_date: '2024',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
    ],
  },

  executive: {
    personal_info: {
      first_name: 'Marcus',
      last_name: 'Vance',
      professional_title: 'VP of Engineering & Technology',
      email: 'm.vance@executivemail.com',
      phone: '+1 (555) 567-8901',
      city: 'San Francisco',
      country: 'CA',
      linkedin: 'linkedin.com/in/marcusvance-tech',
    },
    summary: 'Executive Technology Leader with 12+ years of experience scaling high-growth engineering teams, driving digital transformation, and executing strategic enterprise roadmaps.',
    education: [
      {
        degree: 'M.S. in Computer Science',
        school: 'Stanford University',
        location: 'Stanford, CA',
        start_date: '2010',
        end_date: '2012',
      },
    ],
    experience: [
      {
        job_title: 'Vice President of Engineering',
        company: 'Vortex Cloud Enterprises',
        location: 'San Francisco, CA',
        start_date: '2021',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Scaled global engineering team from 25 to 110 engineers across 4 geographic hubs.\n• Oversaw delivery of flagship enterprise product generating $42M in annual recurring revenue.',
      },
      {
        job_title: 'Director of Software Engineering',
        company: 'Aura Software Solutions',
        location: 'San Francisco, CA',
        start_date: '2017',
        end_date: '2021',
        currently_working: false,
        achievements: '• Spearheaded architectural migration from monolithic backend to Kubernetes microservices.',
      },
    ],
    skills: [
      'Strategic Roadmap Execution',
      'Team Leadership & Hiring',
      'Cloud Architecture (AWS/GCP)',
      'Budget & P&L Management',
      'Enterprise Cybersecurity',
      'Agile Transformation',
    ],
    projects: [
      {
        project_name: 'Enterprise AI Modernization Roadmap',
        role: 'Executive Sponsor',
        technologies: 'Generative AI, Large Language Models, Cloud Security',
        description: 'Directed company-wide AI copilot integration improving team velocity by 32%.',
      },
    ],
    certifications: [
      {
        certification_name: 'Certified Information Systems Security Professional (CISSP)',
        issuing_organization: '(ISC)²',
        issue_date: '2022',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'German', proficiency: 'Conversational' },
    ],
  },

  elegant: {
    personal_info: {
      first_name: 'Victoria',
      last_name: 'Sterling',
      professional_title: 'Senior UX/UI & Product Architect',
      email: 'victoria.sterling@example.com',
      phone: '+1 (555) 678-9012',
      city: 'Boston',
      country: 'MA',
      linkedin: 'linkedin.com/in/victoriasterling',
      portfolio: 'victoriasterling.design',
    },
    summary: 'Accomplished UX Architect with 7+ years of experience crafting accessible, elegant digital design systems and high-conversion user journeys for Fortune 500 brands.',
    education: [
      {
        degree: 'Bachelor of Fine Arts in Interaction Design',
        school: 'Rhode Island School of Design',
        location: 'Providence, RI',
        start_date: '2014',
        end_date: '2018',
      },
    ],
    experience: [
      {
        job_title: 'Lead Product Designer',
        company: 'Beacon Studio Boston',
        location: 'Boston, MA',
        start_date: '2021',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Established unified design system adopted by 14 product squads, increasing UI consistency by 60%.\n• Designed customer onboarding flow that improved trial-to-paid conversion rate by 24%.',
      },
      {
        job_title: 'Senior UI/UX Designer',
        company: 'Nexus Creative Agency',
        location: 'Boston, MA',
        start_date: '2018',
        end_date: '2021',
        currently_working: false,
        achievements: '• Conducted usability testing sessions and designed award-winning enterprise web portals.',
      },
    ],
    skills: [
      'Design Systems & Tokens',
      'Figma & Prototyping',
      'User Research & Testing',
      'Information Architecture',
      'WCAG 2.1 Accessibility',
      'HTML5 / CSS3 / React UI',
    ],
    projects: [
      {
        project_name: 'Omnichannel Design System',
        role: 'Lead Architect',
        technologies: 'Figma, Storybook, React, CSS Variables',
        description: 'Comprehensive component library with 200+ accessible atomic design components.',
      },
    ],
    certifications: [
      {
        certification_name: 'Nielsen Norman Group UX Master Certified',
        issuing_organization: 'NN/g',
        issue_date: '2023',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Italian', proficiency: 'Fluent' },
    ],
  },

  corporate: {
    personal_info: {
      first_name: 'David',
      last_name: 'Sterling',
      professional_title: 'Director of Corporate Finance',
      email: 'david.sterling@example.com',
      phone: '+1 (555) 789-0123',
      city: 'Chicago',
      country: 'IL',
      linkedin: 'linkedin.com/in/davidsterling-cfa',
    },
    summary: 'Strategic Finance Leader with 9+ years of expertise in financial modeling, FP&A, capital allocation, and driving corporate profitability initiatives.',
    education: [
      {
        degree: 'MBA in Corporate Finance',
        school: 'Kellogg School of Management',
        location: 'Evanston, IL',
        start_date: '2016',
        end_date: '2018',
      },
    ],
    experience: [
      {
        job_title: 'Director of FP&A',
        company: 'Sterling Capital Holdings',
        location: 'Chicago, IL',
        start_date: '2021',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Managed $85M annual corporate budget with variance under 1.8% across 6 subsidiaries.\n• Led financial due diligence on two acquisitions valued at $34M combined.',
      },
      {
        job_title: 'Senior Financial Analyst',
        company: 'Midwest Banking Corp',
        location: 'Chicago, IL',
        start_date: '2018',
        end_date: '2021',
        currently_working: false,
        achievements: '• Built automated cash flow forecasting models in Power BI and advanced Excel.',
      },
    ],
    skills: [
      'Financial Modeling & Valuation',
      'Budgeting & Forecasting (FP&A)',
      'M&A Due Diligence',
      'Power BI & Advanced Excel',
      'ERP Financial Systems',
      'Corporate Governance',
    ],
    projects: [
      {
        project_name: 'Automated Financial Reporting Pipeline',
        role: 'Project Sponsor',
        technologies: 'Power BI, SQL, NetSuite ERP',
        description: 'Consolidated financial reports across 6 business units, saving 120 hours/month.',
      },
    ],
    certifications: [
      {
        certification_name: 'Chartered Financial Analyst (CFA)',
        issuing_organization: 'CFA Institute',
        issue_date: '2020',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
    ],
  },

  tech_developer: {
    personal_info: {
      first_name: 'Ryan',
      last_name: 'Chen',
      professional_title: 'Senior Backend & Cloud Engineer',
      email: 'ryan.chen@example.com',
      phone: '+1 (555) 890-1234',
      city: 'San Jose',
      country: 'CA',
      github: 'github.com/ryanchen-dev',
      linkedin: 'linkedin.com/in/ryanchen-cloud',
    },
    summary: 'DevOps & Backend Engineer with 5+ years of experience building resilient cloud infrastructure, CI/CD pipelines, and high-performance Go/Rust microservices.',
    education: [
      {
        degree: 'B.S. in Computer Science',
        school: 'San Jose State University',
        location: 'San Jose, CA',
        start_date: '2016',
        end_date: '2020',
      },
    ],
    experience: [
      {
        job_title: 'Senior Cloud Engineer',
        company: 'Silicon Cloudworks',
        location: 'San Jose, CA',
        start_date: '2022',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Architected Kubernetes clusters across AWS and GCP hosting 80+ production microservices.\n• Automated GitHub Actions CI/CD pipelines, cutting deployment cycle times by 65%.',
      },
      {
        job_title: 'Backend Software Developer',
        company: 'BayTech Systems',
        location: 'San Jose, CA',
        start_date: '2020',
        end_date: '2022',
        currently_working: false,
        achievements: '• Developed high-throughput REST and gRPC services in Go handling 25,000 req/sec.',
      },
    ],
    skills: [
      'Go / Python / Rust',
      'Kubernetes & Helm',
      'Terraform (IaC)',
      'AWS / GCP Cloud',
      'Docker & Linux Systems',
      'Prometheus & Grafana',
    ],
    projects: [
      {
        project_name: 'Zero-Downtime Multi-Region Mesh',
        role: 'Lead Infrastructure Engineer',
        technologies: 'Kubernetes, Istio, Terraform, AWS EKS',
        description: 'Engineered multi-region service mesh with automated failover and telemetry monitoring.',
      },
    ],
    certifications: [
      {
        certification_name: 'Certified Kubernetes Administrator (CKA)',
        issuing_organization: 'Cloud Native Computing Foundation',
        issue_date: '2023',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Mandarin', proficiency: 'Native' },
    ],
  },

  fresh_graduate: {
    personal_info: {
      first_name: 'Emily',
      last_name: 'Zhang',
      professional_title: 'B.S. Computer Science Graduate',
      email: 'emily.zhang@example.com',
      phone: '+1 (555) 901-2345',
      city: 'Berkeley',
      country: 'CA',
      linkedin: 'linkedin.com/in/emilyzhang-cs',
      github: 'github.com/emilyzhang',
    },
    summary: 'Motivated Computer Science graduate with strong foundations in software engineering, data structures, and web technologies. Passionate about building impactful software.',
    education: [
      {
        degree: 'Bachelor of Science in Computer Science (GPA: 3.85/4.0)',
        school: 'University of California, Berkeley',
        location: 'Berkeley, CA',
        start_date: '2022',
        end_date: '2026',
        description: 'Dean’s Honor List (All Semesters). Coursework: Data Structures, Algorithms, Operating Systems, Database Systems, Artificial Intelligence.',
      },
    ],
    experience: [
      {
        job_title: 'Software Engineering Intern',
        company: 'BayArea FinTech Labs',
        location: 'San Francisco, CA',
        start_date: 'Jun 2025',
        end_date: 'Aug 2025',
        currently_working: false,
        achievements: '• Developed customer transaction export features using React, Node.js, and PostgreSQL.\n• Wrote comprehensive unit and integration tests, increasing code coverage to 92%.',
      },
    ],
    projects: [
      {
        project_name: 'Collaborative Code Editor',
        role: 'Full Stack Creator',
        technologies: 'React, Node.js, WebSockets, Redis',
        description: 'Real-time collaborative markdown and code editor supporting concurrent multi-user typing.',
      },
      {
        project_name: 'Campus Event Discovery Mobile Web App',
        role: 'Lead Developer',
        technologies: 'Next.js, Tailwind CSS, Supabase',
        description: 'Interactive map-based university event finder used by 2,500+ active students.',
      },
    ],
    skills: [
      'Java & Python',
      'JavaScript / TypeScript',
      'React & Next.js',
      'SQL & PostgreSQL',
      'Git / GitHub Actions',
      'Data Structures & Algorithms',
    ],
    certifications: [
      {
        certification_name: 'AWS Certified Cloud Practitioner',
        issuing_organization: 'Amazon Web Services',
        issue_date: '2025',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Mandarin', proficiency: 'Fluent' },
    ],
  },

  creative: {
    personal_info: {
      first_name: 'Chloe',
      last_name: 'Bennett',
      professional_title: 'Lead Creative & UI/UX Designer',
      email: 'chloe.bennett@example.com',
      phone: '+1 (555) 012-3456',
      city: 'Los Angeles',
      country: 'CA',
      portfolio: 'chloebennett.portfolio',
      linkedin: 'linkedin.com/in/chloebennett-creative',
    },
    summary: 'Creative Visual Designer with 6+ years of experience blending modern aesthetics, brand storytelling, and interactive UI systems to create memorable brand experiences.',
    education: [
      {
        degree: 'Bachelor of Design in Digital Media',
        school: 'ArtCenter College of Design',
        location: 'Pasadena, CA',
        start_date: '2016',
        end_date: '2020',
      },
    ],
    experience: [
      {
        job_title: 'Senior Brand & Product Designer',
        company: 'Prism Creative Agency',
        location: 'Los Angeles, CA',
        start_date: '2022',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Directed brand identity and UI overhauls for 18 tech and lifestyle client accounts.\n• Boosted client engagement metrics by 38% through responsive micro-interactions.',
      },
      {
        job_title: 'Visual Designer',
        company: 'Studio Wave',
        location: 'Los Angeles, CA',
        start_date: '2020',
        end_date: '2022',
        currently_working: false,
        achievements: '• Created high-converting visual assets, typography palettes, and interactive prototypes.',
      },
    ],
    skills: [
      'Brand Identity & Art Direction',
      'Figma & Design Systems',
      'UI/UX & Prototyping',
      'Motion Design & After Effects',
      'Typography & Color Theory',
      'HTML / CSS / Tailwind',
    ],
    projects: [
      {
        project_name: 'Neon Global Brand Identity Overhaul',
        role: 'Creative Lead',
        technologies: 'Figma, Illustrator, After Effects',
        description: 'Complete brand guide and web UI redesign for international consumer tech startup.',
      },
    ],
    certifications: [
      {
        certification_name: 'Certified Digital Product Designer',
        issuing_organization: 'Interaction Design Foundation',
        issue_date: '2023',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Fluent' },
    ],
  },

  academic: {
    personal_info: {
      first_name: 'Dr. Eleanor',
      last_name: 'Vance',
      professional_title: 'Postdoctoral Research Fellow in Data Science',
      email: 'eleanor.vance@harvard.edu',
      phone: '+1 (555) 123-9876',
      city: 'Cambridge',
      country: 'MA',
      linkedin: 'linkedin.com/in/dr-eleanor-vance',
    },
    summary: 'Researcher and Data Scientist specializing in statistical learning, natural language processing, and high-dimensional computational genomics.',
    education: [
      {
        degree: 'Ph.D. in Computational Data Science',
        school: 'Harvard University',
        location: 'Cambridge, MA',
        start_date: '2020',
        end_date: '2024',
        description: 'Dissertation: "Neural Attention Mechanisms for Multi-Modal Temporal Dynamics".',
      },
      {
        degree: 'B.S. in Applied Mathematics & Statistics',
        school: 'MIT',
        location: 'Cambridge, MA',
        start_date: '2016',
        end_date: '2020',
      },
    ],
    experience: [
      {
        job_title: 'Postdoctoral Research Fellow',
        company: 'Center for Computational Science',
        location: 'Cambridge, MA',
        start_date: '2024',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Principal investigator on 2 NIH-funded research grants totaling $1.2M in funding.\n• Published 7 peer-reviewed papers in NeurIPS, ICML, and IEEE Transactions.',
      },
      {
        job_title: 'Graduate Teaching & Research Fellow',
        company: 'Harvard University',
        location: 'Cambridge, MA',
        start_date: '2021',
        end_date: '2024',
        currently_working: false,
        achievements: '• Lectured graduate-level courses in Machine Learning and Applied Bayesian Statistics.',
      },
    ],
    skills: [
      'Statistical Machine Learning',
      'Python (PyTorch / Scipy)',
      'R & Bioconductor',
      'High-Performance Computing',
      'Experimental Research Design',
      'Academic Publishing & Grant Writing',
    ],
    projects: [
      {
        project_name: 'OpenBioML Temporal Framework',
        role: 'Lead Researcher',
        technologies: 'Python, PyTorch, CUDA, Docker',
        description: 'Open-source scientific computing package with 1,800+ GitHub stars.',
      },
    ],
    certifications: [
      {
        certification_name: 'National Science Foundation Graduate Research Fellowship',
        issuing_organization: 'NSF',
        issue_date: '2022',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'German', proficiency: 'Academic' },
    ],
  },

  simple_professional: {
    personal_info: {
      first_name: 'Robert',
      last_name: 'Miller',
      professional_title: 'Operations & Project Manager',
      email: 'robert.miller@example.com',
      phone: '+1 (555) 234-8765',
      city: 'Denver',
      country: 'CO',
      linkedin: 'linkedin.com/in/robertmiller-pmp',
    },
    summary: 'Results-oriented Operations Project Manager with 7+ years of experience leading cross-functional engineering teams, optimizing supply chain logistics, and managing complex multi-million dollar deliverables.',
    education: [
      {
        degree: 'Bachelor of Science in Business Administration',
        school: 'University of Colorado Boulder',
        location: 'Boulder, CO',
        start_date: '2015',
        end_date: '2019',
      },
    ],
    experience: [
      {
        job_title: 'Senior Operations Project Manager',
        company: 'Summit Industrial Solutions',
        location: 'Denver, CO',
        start_date: '2022',
        end_date: 'Present',
        currently_working: true,
        achievements: '• Managed $18M equipment rollout across 12 facilities, finishing on-time and 6% under budget.\n• Implemented Lean Six Sigma workflow improvements reducing cycle time by 28%.',
      },
      {
        job_title: 'Project Coordinator',
        company: 'Mile High Logistics',
        location: 'Denver, CO',
        start_date: '2019',
        end_date: '2022',
        currently_working: false,
        achievements: '• Coordinated daily operational timelines and stakeholder communications for 40+ project teams.',
      },
    ],
    skills: [
      'Project Planning & Execution',
      'Lean Six Sigma / Process Optimization',
      'Budget & Cost Control',
      'Agile / Scrum & Waterfall',
      'Vendor & Contract Management',
      'Jira / Asana / MS Project',
    ],
    projects: [
      {
        project_name: 'Facility Automation Modernization',
        role: 'Project Manager',
        technologies: 'Lean Six Sigma, Jira, Power BI',
        description: 'Led end-to-end upgrade of automated distribution warehouse boosting throughput by 35%.',
      },
    ],
    certifications: [
      {
        certification_name: 'Project Management Professional (PMP)',
        issuing_organization: 'Project Management Institute (PMI)',
        issue_date: '2022',
      },
    ],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Spanish', proficiency: 'Conversational' },
    ],
  },
}

// Fallback default sample data
export const SAMPLE_PREVIEW_RESUME = TEMPLATE_SAMPLES.ats_classic
