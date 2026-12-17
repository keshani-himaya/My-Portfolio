
/**
 * Centralized Portfolio Content Store
 * Keshani Himaya
 */

export const profileData = {
  fullName: 'Keshani Himaya',
  monogram: 'KH',
  title: 'BICT Hons University of Vavuniya',
  availability: 'Open to work',

  heroIntro:
    'I am an Information and Communication Technology undergraduate at the University of Vavuniya with an interest in software development, web technologies and user-centred system design. I am eager to apply my academic knowledge, develop practical skills and contribute to meaningful technology solutions.',

  aboutSummary: [
    'I am currently pursuing a Bachelor of Information and Communication Technology (Honours) degree at the University of Vavuniya. My academic interests include software development, database management, web technologies and System Analysis & Design, with a focus on creating reliable and user-friendly digital solutions.',

    'I value continuous learning, creative thinking and a structured approach to problem-solving. I aim to combine technical knowledge with an understanding of user requirements, clear communication and thoughtful design to create practical solutions that address real-world needs.',
  ],

  academicBackground:
    'I am pursuing a Bachelor of Information and Communication Technology (Honours) degree at the Faculty of Technological Studies, University of Vavuniya. My academic focus includes programming, database systems, computer networking, software development, human-computer interaction and system modelling.',

  careerObjective:
    'To begin my professional career in the ICT industry through an internship that allows me to apply my academic knowledge, gain practical experience and strengthen my technical and interpersonal skills while contributing to real-world projects.',

  careerInterests:
    'I am interested in opportunities in software development, front-end engineering, UI/UX design and system analysis. I hope to work in a collaborative environment where I can learn from experienced professionals and contribute to the development of effective digital solutions.',

  strengths: [
    {
      title: 'Analytical Problem-Solving',
      icon: 'puzzle',
      detail: 'I map the requirements before choosing a solution.',
    },
    {
      title: 'Continuous Learning',
      icon: 'book',
      detail: 'I learn new tools by building with them.',
    },
    {
      title: 'Teamwork & Communication',
      icon: 'users',
      detail: 'I share ideas and listen before deciding.',
    },
  ],

  secondaryPortrait: {
    src: 'images/avatar.png',
    alt: 'Illustrated avatar of Keshani Himaya working on a laptop',
  },

  interests: [
    'Software & Web Development',
    'UI/UX Design & Accessibility',
    'System Analysis & Design',
    'Database Management',
  ],

  focusAreas: [
    {
      label: 'Current Status',
      value: 'BICT (Hons) Undergraduate',
    },
    {
      label: 'Target Roles',
      value: 'Software Development / UI/UX / Business Analysis Intern',
    },
    {
      label: 'Location',
      value: 'Sri Lanka',
    },
  ],

  portrait: {
    src: 'images/profile.jpeg',
    alt: 'Professional portrait of Keshani Himaya',
  },

  cv: {
    isPending: false,
    fileUrl: 'https://drive.google.com/file/d/1aNtZp-thO8aKiEwAHjCqzzo4hp2LGKbH/view?usp=sharing',
    fileUrl_img: 'images/certificates/cv.png',
    downloadName: 'Keshani_Himaya_CV.pdf',
    lastUpdated: 'December 2026',

    invitation:
      'Explore my academic background, technical skills and certifications through my curriculum vitae. Open it in the browser or download a copy as a PDF.',

    highlights: [
      'Undergraduate in Computer Systems Networking and Telecommunications at the University of Vavuniya',
      'Cisco Networking Academy coursework in IPv4 subnetting, IPv6 addressing, Cisco IOS and cybersecurity fundamentals',
      'Hands-on web skills in HTML, CSS and JavaScript, applied in the NetPulse network monitoring dashboard',
    ],
  },

  contact: {
    email: 'keshanihimaya6@gmail.com',
    isPlaceholderEmail: false,

    linkedinUrl:
      'https://www.linkedin.com/in/keshani-himaya-20419b366/',
    isPlaceholderLinkedIn: false,

    githubUrl:
      'https://github.com/keshani-himaya/',
    isPlaceholderGitHub: false,

    otherPlatform: {
      label: 'Professional Platform',
      url: '',
    },
  },
};


/* =========================================
   EDUCATION
========================================= */

export const educationData = [
  {
    id: 'edu-1',

    degree:
      'Bachelor of Information and Communication Technology (Honours)',

    institution:
      'University of Vavuniya — Faculty of Technological Studies',

    period: 'Currently pursuing',
    status: 'Undergraduate',

    highlights: [
      'Academic focus on computing fundamentals and practical technology applications.',
      'Developing knowledge of structured system design and software development.',
    ],

    coursework: [
      'System Analysis & Design (TICT2252)',
      'Database Management Systems',
      'Human-Computer Interaction',
      'Computer Networking',
      'Object-Oriented Programming',
      'Data Structures & Algorithms',
    ],
  },
];


/* =========================================
   CERTIFICATIONS

   Verified Cisco Networking Academy badges stored in
   publicimages/certificates.
========================================= */

export const certificatesData = [
  {
    id: 'linux-unhatched',
    title: 'Linux Unhatched',
    issuer: 'Cisco Networking Academy',
    image: 'images/certificates/linux-unhatched.png',
  },
  {
    id: 'networking-basics',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    image: 'images/certificates/networking-basics.png',
  },
  {
    id: 'python-essentials-1',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    image: 'images/certificates/python-essentials-1.png',
  },
];


/* =========================================
   TECHNICAL SKILLS

   Logo wall for the skills section. Marks live in
   publicimages/logos and keep their official brand colours.
========================================= */

export const skillLogos = [
  { id: 'figma', name: 'Figma', src: 'images/logos/figma.svg' },
  { id: 'cplusplus', name: 'C++', src: 'images/logos/cplusplus.svg' },
  { id: 'csharp', name: 'C#', src: 'images/logos/csharp.svg' },
  { id: 'sql', name: 'SQL', src: 'images/logos/sql.svg' },
  { id: 'html5', name: 'HTML', src: 'images/logos/html5.svg' },
  { id: 'java', name: 'Java', src: 'images/logos/java.svg' },
  { id: 'css3', name: 'CSS', src: 'images/logos/css3.svg' },
  { id: 'git', name: 'Git', src: 'images/logos/git.svg' },
  { id: 'python', name: 'Python', src: 'images/logos/python.svg' },
  { id: 'linux', name: 'Linux', src: 'images/logos/linux.svg' },
  { id: 'javascript', name: 'JavaScript', src: 'images/logos/javascript.svg' },
  { id: 'tailwindcss', name: 'Tailwind CSS', src: 'images/logos/tailwindcss.svg' },
  { id: 'vite', name: 'Vite', src: 'images/logos/vite.svg' },
  { id: 'php', name: 'PHP', src: 'images/logos/php.svg' },
];


/* =========================================
   PROJECT TOOL LOGOS

   Maps a project's tools to their logo mark. Tools without
   a logo (design disciplines and similar) fall back to a text badge.
========================================= */

export const toolLogos = {
  React: 'images/logos/react.svg',
  Vite: 'images/logos/vite.svg',
  'Tailwind CSS': 'images/logos/tailwindcss.svg',
  JavaScript: 'images/logos/javascript.svg',
  'HTML/CSS': 'images/logos/html5.svg',
  Figma: 'images/logos/figma.svg',
  GSAP: 'images/logos/gsap.svg',
  'Framer Motion': 'images/logos/framer-motion.svg',
  'Three.js': 'images/logos/threejs.svg',
};


/* =========================================
   PROJECT CATEGORIES
========================================= */

export const projectCategories = [
  'All',
  'Web App',
  'UI/UX & SAD',
];


/* =========================================
   PROJECTS

   Every card uses a real screenshot from the built
   project, stored in publicimages/projects.
========================================= */

export const projectsData = [
  {
    id: 'lunasphere',
    title: 'LunaSphere — 3D Moon Explorer',
    category: 'Web App',
    timeframe: 'Personal project',

    image: 'images/projects/lunasphere.jpg',
    imageAlt:
      'LunaSphere hero with a 3D moon, moon information panel and moon phase selector',

    shortDescription:
      'A dark cosmic web experience for exploring the Moon in 3D, with live lunar data panels and a phase selector.',

    description:
      'LunaSphere is a single-page space explorer. A 3D moon sits at the centre of a nebula backdrop, framed by hero copy, a moon-information panel (distance from Earth, orbital period, surface temperature, diameter and gravity), a current-phase card and an eight-phase selector from New Moon to Waning Crescent.',

    problem:
      'Static articles about the Moon make it hard to connect orbital data with what the surface and the phases actually look like, so the details are skimmed instead of explored.',

    contribution:
      'Designed and built the interface end to end: visual direction, layout, the 3D viewer controls, phase-selector state and the responsive arrangement of the information panels.',

    tools: [
      'JavaScript',
      'Three.js',
      'HTML/CSS',
      'UI Design',
    ],

    githubUrl: '',
    liveUrl: '',
  },

  {
    id: 'netpulse',
    title: 'NetPulse — Network Monitoring Dashboard',
    category: 'Web App',
    timeframe: 'Personal project',

    image: 'images/projects/netpulse.jpg',
    imageAlt:
      'NetPulse dashboard with device statistics, traffic chart, security overview and activity feed',

    shortDescription:
      'A network monitoring dashboard that turns device status, traffic and security data into one readable dark interface.',

    description:
      'NetPulse is a monitoring console for a small network. KPI tiles summarise total, online and offline devices plus latency; an area chart compares download and upload traffic over 24 hours; a security panel pairs a health ring with firewall, intrusion-detection and system states; and a device-status donut, activity feed and threat map complete the dashboard.',

    problem:
      'Network health is usually spread across router pages, monitoring tools and logs, so answering “is everything fine?” takes several screens.',

    contribution:
      'Owned the information architecture, the dark visual system, the chart and donut visuals and the responsive dashboard layout.',

    tools: [
      'Dashboard UI',
      'Data Visualisation',
      'JavaScript',
      'UI/UX Design',
    ],

    githubUrl: '',
    liveUrl: '',
  },

  {
    id: 'waranazi',
    title: 'WARANAZI — Jewellery Storefront',
    category: 'UI/UX & SAD',
    timeframe: 'Design-led concept',

    image: 'images/projects/waranazi.jpg',
    imageAlt:
      'WARANAZI hero: oversized serif wordmark over a pearl necklace photographed in its box',

    shortDescription:
      'An editorial storefront concept for a fine-jewellery brand, built around oversized serif typography and full-bleed product photography.',

    description:
      'WARANAZI explores a quieter luxury storefront: a full-bleed pearl still life, an oversized wordmark set across the hero, a thin gold rule, a calligraphic tagline and a restrained navigation (Shop, Collections, Our Story, Ateliers, Contact) with a cart indicator. One product per screen, and the typography carries the brand.',

    problem:
      'Jewellery sites often compete with their own products through busy layouts, which weakens the sense of material quality and brand calm.',

    contribution:
      'Set the art direction, typography system and page composition, and prepared the layered hero treatment and hover micro-interactions.',

    tools: [
      'Figma',
      'Typography',
      'HTML/CSS',
      'Art Direction',
    ],

    githubUrl: '',
    liveUrl: '',
  },

  {
    id: 'project-1',
    title: 'Personal Portfolio Website',
    category: 'Web App',
    timeframe: 'In development',

    image: 'images/projects/portfolio-site.jpg',
    imageAlt:
      'Hero of the portfolio site: name, introduction and portrait on a lilac background',

    shortDescription:
      'A personal portfolio website designed to present academic qualifications, technical skills and project experience in a professional and accessible format.',

    description:
      'The portfolio is designed as a central digital platform for presenting an ICT undergraduate profile. Its scope includes a personal introduction, education, technical skills, project showcase, CV and contact information, organized within a consistent and responsive interface.',

    problem:
      'Academic achievements and technical projects can be difficult to present clearly when information is spread across separate documents and platforms.',

    contribution:
      'Individual work across the whole build: requirements and content structure, the visual system, responsive layout, section animation and accessibility and browser testing.',

    tools: [
      'React',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'Framer Motion',
    ],

    githubUrl: 'https://github.com/keshani-himaya/My-Portfolio',
    liveUrl: 'https://keshani-himaya.github.io/My-Portfolio',
  },
];
