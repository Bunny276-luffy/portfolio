/**
 * Yashasvi Beesam — Minimal Executive Portfolio Data
 */

export const PORTFOLIO_DATA = {
  identity: {
    name: 'Yashasvi Beesam',
    role: 'Full Stack & AI Systems Engineer',
    statusBadge: 'Open to Internships',
    headline: 'Full-stack systems & applied AI, built to hold.',
    subheadline:
      'Computer Science (AI & ML) undergraduate engineering dependable backends, clean interfaces, and verifiable ML pipelines.',
    location: 'SRMIST · Chennai / Trichy',
    email: 'yashasvibesam@gmail.com',
    github: 'https://github.com/Bunny276-luffy',
    linkedin: 'https://www.linkedin.com/in/yashasvi-beesam-1a067128a/',
    contactInvite:
      'Available for Full Stack Developer and AI/ML Engineering internships — reach out directly to discuss systems, roles, or collaborations.',
  },

  metrics: [
    { value: '8.9', suffix: '/10', label: 'SRMIST CGPA' },
    { value: '2', suffix: '', label: 'Industry Internships' },
    { value: '4', suffix: '', label: 'Flagship Systems' },
    { value: '2028', suffix: '', label: 'B.Tech CSE (AI & ML)' },
  ],

  education: [
    {
      institution: 'SRM Institute of Science and Technology',
      degree: 'B.Tech CSE — AI & Machine Learning',
      period: '2024 – 2028',
      grade: 'CGPA 8.9 / 10.0',
      focus: 'Focused on deep learning, algorithms, systems programming, and database architecture.',
    },
    {
      institution: 'Narayana Junior College',
      degree: 'Intermediate (MPC)',
      period: '2022 – 2024',
      grade: 'Higher Secondary Certificate',
      focus: 'Rigorous foundation in multivariable calculus, physics, and analytical problem solving.',
    },
    {
      institution: 'CMR Model High School',
      degree: 'Secondary School Certificate (SSC)',
      period: '2021 – 2022',
      grade: 'Graduated with Distinction',
      focus: 'Consistent academic distinction across mathematics and foundational sciences.',
    },
  ],

  experience: [
    {
      company: 'Pratinik Infotech',
      role: 'Full Stack Developer Intern',
      period: 'Jun 2025 – Aug 2025',
      summary:
        'Built end-to-end product features connecting React interfaces with Node.js REST services and PostgreSQL persistence.',
      bullets: [
        'Designed normalized SQL schemas and optimized queries for daily operational workflows.',
        'Debugged async API endpoints, strengthened input validation, and shipped via code reviews.',
      ],
      stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'REST APIs'],
    },
    {
      company: 'Tripple One Solutions',
      role: 'Web Development Intern',
      period: 'Jul 2025 – Sep 2025',
      summary:
        'Engineered modular client-facing UI components and integrated asynchronous backend REST endpoints.',
      bullets: [
        'Built responsive, accessible frontend components aligned with design specifications.',
        'Resolved state and layout bottlenecks through end-to-end journey testing.',
      ],
      stack: ['JavaScript', 'React', 'HTML/CSS', 'REST APIs', 'Git'],
    },
  ],

  credentials: [
    {
      title: 'Smart India Hackathon (SIH)',
      line: 'Architected and pitched practical software solutions for national civic problem statements.',
    },
    {
      title: "Dean's Honor List",
      line: 'Sustained 8.9 / 10.0 cumulative CGPA in B.Tech CSE (AI & ML) at SRMIST.',
    },
    {
      title: 'Full-Stack & Python Certifications',
      line: 'Verified training across full-stack web engineering, Python systems, and SQL databases.',
    },
  ],

  projects: [
    {
      id: 'civictrust',
      title: 'CivicTrust',
      category: 'CivicTech · Spatial Verification',
      summary:
        'Automated civic grievance verification platform using 100m GPS geofencing, EXIF metadata validation, and 50m spatial clustering to eliminate duplicate or bogus municipal reports.',
      stack: ['Next.js 15', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Docker'],
      github: 'https://github.com/Bunny276-luffy/CGTA---GHMC',
      linkLabel: 'Repository ↗',
    },
    {
      id: 'emergency-ai',
      title: 'Emergency AI',
      category: 'Full Stack · Real-Time Coordination',
      summary:
        'Real-time emergency coordination platform connecting citizens, field responders, and hospital officers via live WebSocket tracking, automated triage, and bed reservation sync.',
      stack: ['React', 'Node.js', 'PostgreSQL', 'Socket.io', 'Leaflet'],
      github: 'https://github.com/Bunny276-luffy/ARM',
      linkLabel: 'Repository ↗',
    },
    {
      id: 'impactlens',
      title: 'ImpactLens AI',
      category: 'Data Intelligence · OCR Verification',
      summary:
        'NGO grant evidence auditing platform extracting invoice line-items via Tesseract OCR and flagging duplicate claims across grants with perceptual image hashing.',
      stack: ['Next.js', 'FastAPI', 'Tesseract OCR', 'OpenCV', 'PostgreSQL'],
      github: 'https://github.com/Bunny276-luffy/impactlens-ai',
      linkLabel: 'Repository ↗',
    },
    {
      id: 'neuroscan',
      title: 'NeuroScan',
      category: 'Biomedical AI · Computer Vision',
      summary:
        'Uncertainty-aware PyTorch U-Net pipeline for multi-modal brain tumor MRI segmentation, pairing anatomical masks with Monte Carlo Dropout confidence maps.',
      stack: ['Python', 'PyTorch', 'U-Net', 'OpenCV', 'CUDA'],
      github: 'https://github.com/Bunny276-luffy',
      linkLabel: 'View Profile / Demo on Request',
    },
  ],

  technicalStack: {
    groups: [
      {
        title: 'Languages',
        items: ['JavaScript (ES6+)', 'Python', 'C / C++', 'Java', 'SQL'],
      },
      {
        title: 'AI / ML & Vision',
        items: ['PyTorch', 'U-Net & MC Dropout', 'OpenCV', 'Tesseract OCR', 'NLP Triage'],
      },
      {
        title: 'Full-Stack Web',
        items: ['React & Next.js 15', 'Node.js & Express', 'FastAPI', 'REST & Socket.io', 'Tailwind CSS & GSAP'],
      },
      {
        title: 'Databases & Tools',
        items: ['PostgreSQL & PostGIS', 'MySQL & MongoDB', 'Prisma ORM', 'Docker', 'UiPath RPA'],
      },
    ],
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
  },

  navItems: [
    { id: 'intro', label: 'Intro', target: 'intro' },
    { id: 'education', label: 'Education', target: 'education' },
    { id: 'experience', label: 'Experience', target: 'experience' },
    { id: 'work', label: 'Projects & Stack', target: 'work' },
    { id: 'contact', label: 'Contact', target: 'contact' },
  ],
};

export const RESUME_DATA = PORTFOLIO_DATA;
