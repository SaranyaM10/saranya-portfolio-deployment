// All portfolio content lives here. Edit this file to update the site.
// Anything set to null is intentionally empty (never invent links or dates).

export const profile = {
  name: 'Saranya M.',
  title: 'Aspiring Full Stack Developer',
  location: 'Cuddalore, Tamil Nadu, India',
  email: 'saranyamanickam1123@gmail.com',
  github: 'https://github.com/SaranyaM10',
  linkedin: 'https://www.linkedin.com/in/saranyam10/',
  intro:
    'M.Sc. Information Technology student and BCA graduate who enjoys building practical web applications, working with databases and learning new technologies through hands-on projects.',
  availability: 'Open to internship and entry-level software development opportunities.',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  paragraphs: [
    'I am an M.Sc. Information Technology student and BCA graduate with a growing interest in software development, full-stack development and database management. I like turning ideas into practical applications that people can actually use.',
    'My projects cover role-based systems, booking workflows, database design and responsive interfaces. I learn by building, testing and improving, and I am looking for an internship or entry-level role where I can contribute to a team and gain real industry experience.',
  ],
  highlights: [
    { icon: 'Award', title: 'Academic achievement', text: 'BCA graduate with a CGPA of 9.03 / 10.' },
    { icon: 'Puzzle', title: 'Problem-solving', text: 'Break features into data, logic and interface, then test each part.' },
    { icon: 'BookOpen', title: 'Technical learning', text: 'Quick to pick up new tools, from React to FastAPI, through projects and training.' },
    { icon: 'Hammer', title: 'Project development', text: 'Four full projects built across PHP, Java, MySQL, PostgreSQL and Oracle.' },
    { icon: 'Users', title: 'Adaptability & teamwork', text: 'Contributed to an internship team and adapted to an unfamiliar tech stack.' },
  ],
}

// level: undefined = used in coursework/projects, 'learning' = currently learning, 'exposure' = project exposure only
export const skillGroups = [
  { icon: 'Code2', title: 'Programming', skills: [{ name: 'Python' }, { name: 'Java' }, { name: 'JavaScript' }, { name: 'PHP' }] },
  {
    icon: 'Layout',
    title: 'Frontend',
    skills: [{ name: 'HTML5' }, { name: 'CSS3' }, { name: 'Bootstrap' }, { name: 'React', level: 'learning' }],
  },
  {
    icon: 'Server',
    title: 'Backend',
    skills: [{ name: 'JSP' }, { name: 'Servlets' }, { name: 'FastAPI', level: 'exposure' }],
  },
  {
    icon: 'Database',
    title: 'Databases',
    skills: [{ name: 'MySQL' }, { name: 'PostgreSQL' }, { name: 'Oracle Database' }, { name: 'SQL' }, { name: 'PL/SQL', level: 'fundamentals' }],
  },
  {
    icon: 'Layers',
    title: 'Concepts',
    skills: [{ name: 'OOP' }, { name: 'CRUD' }, { name: 'Database Management' }, { name: 'Joins & Subqueries' }, { name: 'Indexing' }, { name: 'Triggers' }],
  },
  {
    icon: 'Wrench',
    title: 'Tools',
    skills: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'XAMPP' }, { name: 'Apache Tomcat' }, { name: 'NetBeans' }],
  },
]

export const skillLevelLabels = {
  learning: 'learning',
  exposure: 'project exposure',
  fundamentals: 'fundamentals',
}

export const experience = {
  organization: 'AssureRig Safety Tech Solutions (OPC) Pvt Ltd.',
  // TODO: replace with the exact designation printed on your internship certificate.
  role: 'Intern',
  team: 'Environment Team',
  project: 'EcoPulse ESG',
  dates: null, // Add dates only from your internship certificate.
  responsibilities: [
    'Environmental module planning for the EcoPulse ESG platform.',
    'Documented the environmental input fields needed for data collection.',
    'Worked on resource consumption and emissions metrics.',
    'Studied environmental performance indicators.',
    'Explored normalization and weighted scoring concepts.',
    'Explored how HSE and ESG data can be integrated.',
  ],
  technologies: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL'],
  note: 'Technologies listed were encountered during the internship project; they are not claims of professional expertise.',
}

export const projects = [
  {
    id: 'service-hub',
    icon: 'MapPinned',
    gradient: 'g-violet',
    title: 'Cuddalore Service Hub',
    type: 'M.Sc. academic project',
    overview:
      'A local services platform that connects customers with verified service providers in Cuddalore, with separate panels for customers, providers and administrators.',
    tech: ['PHP', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Customer, provider and administrator panels',
      'Provider verification by the admin',
      'Service management',
      'Location / PIN-code based search',
      'Booking and scheduling',
      'Reviews and complaints',
      'Availability management',
    ],
    repo: null,
    demo: null,
  },
  {
    id: 'ecopulse',
    icon: 'Leaf',
    gradient: 'g-green',
    title: 'EcoPulse ESG',
    type: 'Internship project work — not an independently deployed application',
    overview:
      'Environmental module work for an ESG platform, done during my internship at AssureRig Safety Tech Solutions with the Environment team.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL'],
    features: [
      'ESG module planning',
      'Environmental data collection',
      'Energy and resource metrics',
      'Environmental performance indicators',
      'Normalization and weighted scoring concepts',
      'HSE integration exploration',
    ],
    repo: null,
    demo: null,
    private: true,
  },
  {
    id: 'mentor-mentee',
    icon: 'GraduationCap',
    gradient: 'g-blue',
    title: 'Mentor-Mentee Management System',
    type: 'M.Sc. academic project',
    overview:
      'A role-based academic mentoring system where admins allocate mentors, and mentees request meetings that mentors approve, reject or schedule.',
    tech: ['Java', 'JSP', 'Servlets', 'Oracle Database', 'Apache Tomcat'],
    features: [
      'Admin, Mentor and Mentee modules',
      'Mentor allocation',
      'Meeting requests',
      'Approval and rejection workflows',
      'Meeting scheduling',
    ],
    repo: null,
    demo: null,
  },
  {
    id: 'taxi',
    icon: 'CarTaxiFront',
    gradient: 'g-amber',
    title: 'Online Taxi Booking System',
    type: 'M.Sc. academic project',
    overview:
      'A responsive taxi booking website with a PHP and MySQL backend and an admin dashboard for managing vehicles, drivers and bookings.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    features: [
      'Taxi booking',
      'Vehicle and driver management',
      'Fare estimation',
      'Booking management',
      'Admin dashboard',
      'Payment records',
    ],
    repo: null,
    demo: null,
  },
]

export const education = [
  {
    degree: 'M.Sc. Information Technology',
    institution: "St. Joseph's College of Arts and Science (Autonomous), Cuddalore",
    dates: 'Expected 2027',
    result: 'Currently pursuing',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Krishnasamy College of Science, Arts and Management for Women, Cuddalore',
    dates: '2022 – 2025',
    result: 'CGPA: 9.03 / 10',
  },
]

export const certifications = [
  {
    title: 'Oracle Cloud Infrastructure 2023 Certified Foundations Associate',
    issuer: 'Oracle',
    file: null, // e.g. 'certificates/oci.pdf' once the file is added to public/certificates/
  },
  { title: 'MERN Stack Development – Master Class', issuer: 'NoviTech R&D Pvt Ltd', file: null },
  { title: 'Data Analytics – Master Class', issuer: 'NoviTech R&D Pvt Ltd', file: null },
]

// Contact form: intentionally not included. Add one only after configuring a real form service.
