export type ViewId = 'overview' | 'stack' | 'projects' | 'timeline' | 'contact';

export interface NavViewLink {
  id: ViewId;
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  tier: 'featured' | 'additional';
  title: string;
  category: string;
  tagline: string;
  summary: string;
  architecture: string;
  verification: string;
  highlights: string[];
  stack: string[];
  github: string;
  linkLabel: string;
  themeAccent: 'emerald' | 'cyan' | 'zinc';
  visualKind: 'geofence' | 'dispatch' | 'ocr' | 'neural' | 'rpa' | 'web';
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  span: string;
  skills: { name: string; iconKey: string }[];
}

export interface TimelineEntry {
  id: string;
  kind: 'experience' | 'education' | 'credential';
  title: string;
  organization: string;
  period: string;
  badge: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export const PORTFOLIO = {
  identity: {
    name: 'Yashasvi Beesam',
    roleTitle: 'Full Stack & AI Systems Engineer',
    statusText: 'Available for Internships',
    shortBio:
      'Computer Science (AI & ML) undergraduate at SRMIST engineering resilient backends, clean TypeScript interfaces, and uncertainty-aware ML pipelines.',
    location: 'SRMIST · Chennai / Trichy, India',
    email: 'yashasvibesam@gmail.com',
    github: 'https://github.com/Bunny276-luffy',
    linkedin: 'https://www.linkedin.com/in/yashasvi-beesam-1a067128a/',
  },

  metrics: [
    { value: '8.9/10', label: 'SRMIST CGPA' },
    { value: '2', label: 'Industry Internships' },
    { value: '5+', label: 'Engineered Systems' },
    { value: '2028', label: 'B.Tech AI & ML' },
  ],

  navLinks: [
    { id: 'overview', label: 'Overview', href: '#overview' },
    { id: 'stack', label: 'Stack', href: '#stack' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'timeline', label: 'Timeline', href: '#timeline' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies NavViewLink[],

  skillGroups: [
    {
      id: 'languages',
      title: 'Core Languages',
      subtitle: 'Systems, scripting & query foundations',
      span: 'md:col-span-2',
      skills: [
        { name: 'TypeScript / JS (ES6+)', iconKey: 'code' },
        { name: 'Python', iconKey: 'terminal' },
        { name: 'C / C++', iconKey: 'cpu' },
        { name: 'Java', iconKey: 'braces' },
        { name: 'SQL', iconKey: 'database' },
      ],
    },
    {
      id: 'aiml',
      title: 'AI / ML & Vision',
      subtitle: 'Neural segmentation, OCR & automation',
      span: 'md:col-span-2',
      skills: [
        { name: 'PyTorch', iconKey: 'brain' },
        { name: 'U-Net & MC Dropout', iconKey: 'activity' },
        { name: 'OpenCV', iconKey: 'scan' },
        { name: 'Tesseract OCR', iconKey: 'fileText' },
        { name: 'NLP Triage', iconKey: 'sparkles' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend & Motion',
      subtitle: 'Component architecture & 60fps 2D UI',
      span: 'md:col-span-3',
      skills: [
        { name: 'React & Next.js 15', iconKey: 'layers' },
        { name: 'Tailwind CSS', iconKey: 'palette' },
        { name: 'Framer Motion', iconKey: 'wind' },
        { name: 'Lenis Scroll', iconKey: 'arrowUpDown' },
        { name: 'REST & WebSockets', iconKey: 'radio' },
      ],
    },
    {
      id: 'backend-infra',
      title: 'Backend, Data & Cloud Tools',
      subtitle: 'APIs, spatial databases & containers',
      span: 'md:col-span-3',
      skills: [
        { name: 'Node.js & Express', iconKey: 'server' },
        { name: 'FastAPI', iconKey: 'zap' },
        { name: 'PostgreSQL & PostGIS', iconKey: 'mapPin' },
        { name: 'MySQL & MongoDB', iconKey: 'hardDrive' },
        { name: 'Prisma ORM & Docker', iconKey: 'box' },
      ],
    },
  ] satisfies SkillGroup[],

  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
    'Design & Analysis of Algorithms',
    'Web Technologies',
  ],

  projects: [
    {
      id: 'civictrust',
      tier: 'featured',
      title: 'CivicTrust',
      category: 'CivicTech · Spatial Verification',
      tagline: 'Fraud-resistant civic grievance platform with GPS geofencing & EXIF checks.',
      summary:
        'Automated civic grievance verification platform built to validate, track, and streamline citizen-reported infrastructure issues.',
      architecture:
        'Combines 100m Haversine GPS geofencing, 50m spatial clustering to merge duplicate reports, EXIF metadata checks, and structured municipal ward queues.',
      verification:
        'Validated authentication flows, file sanitization pipelines, spatial boundary edge cases, and multi-department status transitions.',
      highlights: ['100m Haversine Geofence', '50m Spatial Clustering', 'EXIF Forensic Check'],
      stack: ['Next.js 15', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Docker'],
      github: 'https://github.com/Bunny276-luffy/CGTA---GHMC',
      linkLabel: 'View Repository',
      themeAccent: 'emerald',
      visualKind: 'geofence',
    },
    {
      id: 'emergency-ai',
      tier: 'featured',
      title: 'Emergency AI',
      category: 'Full Stack · Real-Time Coordination',
      tagline: 'Live WebSocket emergency coordination across citizens, responders & hospitals.',
      summary:
        'Real-time coordination platform connecting citizens, field responders, and administrative officers during medical emergencies.',
      architecture:
        'Event-driven Node.js and Socket.io channels backed by PostgreSQL persistence, geospatial responder routing, and synchronized hospital bed allocation.',
      verification:
        'Tested multi-client WebSocket event streams, reconnection resilience under packet drops, and transactional consistency on concurrent reservations.',
      highlights: ['Real-Time Socket.io Sync', 'Automated Triage Routing', 'Concurrent Bed Locking'],
      stack: ['React', 'Node.js', 'PostgreSQL', 'Socket.io', 'Leaflet'],
      github: 'https://github.com/Bunny276-luffy/ARM',
      linkLabel: 'View Repository',
      themeAccent: 'cyan',
      visualKind: 'dispatch',
    },
    {
      id: 'impactlens',
      tier: 'featured',
      title: 'ImpactLens AI',
      category: 'Data Intelligence · OCR Auditing',
      tagline: 'Automated grant receipt OCR extraction & duplicate claim detection.',
      summary:
        'NGO grant evidence auditing platform extracting invoice line-items via Tesseract OCR and flagging duplicate claims with perceptual hashing.',
      architecture:
        'FastAPI ingestion pipeline pairing OpenCV preprocessing and Tesseract OCR with perceptual image hashing and normalized Prisma/PostgreSQL records.',
      verification:
        'Evaluated OCR extraction reliability across noisy receipt scans and verified duplicate-hash detection across multi-grant datasets.',
      highlights: ['Tesseract OCR Pipeline', 'Perceptual Image Hashing', 'Auditable Grant Ledger'],
      stack: ['Next.js', 'FastAPI', 'Tesseract OCR', 'OpenCV', 'PostgreSQL'],
      github: 'https://github.com/Bunny276-luffy/impactlens-ai',
      linkLabel: 'View Repository',
      themeAccent: 'emerald',
      visualKind: 'ocr',
    },
    {
      id: 'neuroscan',
      tier: 'additional',
      title: 'NeuroScan',
      category: 'Biomedical AI · Computer Vision',
      tagline: 'Uncertainty-aware U-Net brain tumor MRI segmentation.',
      summary:
        'PyTorch U-Net pipeline pairing anatomical tumor segmentation masks with Monte Carlo Dropout epistemic uncertainty maps.',
      architecture:
        'Multi-modal MRI preprocessing (FLAIR, T1w, T1ce, T2w) with a custom U-Net encoder-decoder and stochastic Monte Carlo Dropout inference.',
      verification:
        'Benchmarked Dice overlap and voxel-level uncertainty calibration across ambiguous boundary slices.',
      highlights: ['PyTorch U-Net', 'Monte Carlo Dropout', 'Multi-Modal MRI'],
      stack: ['Python', 'PyTorch', 'U-Net', 'OpenCV', 'CUDA'],
      github: 'https://github.com/Bunny276-luffy',
      linkLabel: 'View Profile / Demo on Request',
      themeAccent: 'cyan',
      visualKind: 'neural',
    },
    {
      id: 'resolve-ai',
      tier: 'additional',
      title: 'ResolveAI',
      category: 'Enterprise Automation · RPA',
      tagline: 'NLP ticket triage with automated UiPath Orchestrator dispatch.',
      summary:
        'IT helpdesk automation workflow classifying support tickets and triggering robotic backend remediation via REST webhooks.',
      architecture:
        'Intent and priority scoring engine connected to FastAPI REST webhooks, SQL persistence, and UiPath Orchestrator job triggers.',
      verification:
        'Validated webhook retry logic, priority routing rules, and end-to-end ticket state transitions across simulated queues.',
      highlights: ['NLP Intent Classification', 'UiPath Webhook Dispatch', 'SLA Priority Scoring'],
      stack: ['Node.js', 'Python', 'FastAPI', 'UiPath RPA', 'SQL'],
      github: 'https://github.com/Bunny276-luffy/Resolve-AI',
      linkLabel: 'View Repository',
      themeAccent: 'zinc',
      visualKind: 'rpa',
    },
    {
      id: 'portfolio-2026',
      tier: 'additional',
      title: 'Portfolio Architecture',
      category: 'Frontend Systems · 2D Motion',
      tagline: '60fps GPU-composited dark glass portfolio with scroll choreography.',
      summary:
        'Responsive portfolio engineered in React, TypeScript, Tailwind CSS, Framer Motion, and Lenis with strict reduced-motion parity.',
      architecture:
        'Modular motion primitives (<Reveal>, <StaggerGroup>, <MagneticButton>) built strictly on transform and opacity animations.',
      verification:
        'Verified TypeScript strict compilation, responsive layouts across mobile and desktop, and zero console errors.',
      highlights: ['Strict TypeScript', 'GPU-Only 2D Motion', 'Lenis Smooth Scroll'],
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lenis'],
      github: 'https://github.com/Bunny276-luffy/portfolio',
      linkLabel: 'View Repository',
      themeAccent: 'emerald',
      visualKind: 'web',
    },
  ] satisfies ProjectItem[],

  timeline: [
    {
      id: 'tripple-one',
      kind: 'experience',
      title: 'Web Development Intern',
      organization: 'Tripple One Solutions',
      period: 'Jul 2025 – Sep 2025',
      badge: 'Internship',
      summary:
        'Engineered modular client-facing React components and integrated asynchronous backend REST endpoints.',
      bullets: [
        'Built responsive, accessible frontend components aligned with design specifications.',
        'Resolved state and layout bottlenecks through end-to-end user journey testing.',
        'Integrated REST services with client-side validation and clean error states.',
      ],
      tags: ['JavaScript', 'React', 'HTML/CSS', 'REST APIs', 'Git'],
    },
    {
      id: 'pratinik',
      kind: 'experience',
      title: 'Full Stack Developer Intern',
      organization: 'Pratinik Infotech',
      period: 'Jun 2025 – Aug 2025',
      badge: 'Internship',
      summary:
        'Built end-to-end product features connecting React interfaces with Node.js REST services and PostgreSQL.',
      bullets: [
        'Designed normalized SQL schemas and optimized queries for daily operational workflows.',
        'Debugged async API endpoints, strengthened input validation, and shipped via code reviews.',
      ],
      tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'REST APIs'],
    },
    {
      id: 'srmist',
      kind: 'education',
      title: 'B.Tech CSE — AI & Machine Learning',
      organization: 'SRM Institute of Science and Technology',
      period: '2024 – 2028',
      badge: 'CGPA 8.9 / 10.0',
      summary:
        'Undergraduate specialization in Artificial Intelligence, deep learning, algorithms, and database systems.',
      bullets: [
        "Maintained Dean's Honor List academic standing with a 8.9 / 10.0 cumulative CGPA.",
        'Represented and pitched practical software architectures at Smart India Hackathon (SIH).',
      ],
      tags: ['AI & ML', 'DSA', 'DBMS', 'OS & Networks'],
    },
    {
      id: 'narayana',
      kind: 'education',
      title: 'Intermediate Education (MPC)',
      organization: 'Narayana Junior College',
      period: '2022 – 2024',
      badge: 'Higher Secondary',
      summary:
        'Rigorous analytical foundation in multivariable calculus, physics, chemistry, and problem solving.',
      bullets: [
        'Completed state board certification with strong quantitative performance.',
      ],
      tags: ['Mathematics', 'Physics', 'Chemistry'],
    },
    {
      id: 'cmr',
      kind: 'education',
      title: 'Secondary School Certificate (SSC)',
      organization: 'CMR Model High School',
      period: '2021 – 2022',
      badge: 'Distinction',
      summary:
        'Consistent academic distinction across foundational mathematics, sciences, and computing.',
      bullets: [
        'Graduated with distinction and verified technical coursework certifications.',
      ],
      tags: ['Mathematics', 'Science', 'Foundations'],
    },
  ] satisfies TimelineEntry[],

  credentials: [
    {
      title: 'Smart India Hackathon (SIH)',
      detail: 'Architected and pitched practical software solutions for national civic challenges.',
    },
    {
      title: "Dean's Honor List",
      detail: 'Sustained 8.9 / 10.0 cumulative CGPA in B.Tech CSE (AI & ML) at SRMIST.',
    },
    {
      title: 'Full-Stack & Python Certifications',
      detail: 'Verified specializations across full-stack web engineering, Python, and SQL.',
    },
  ],
};
