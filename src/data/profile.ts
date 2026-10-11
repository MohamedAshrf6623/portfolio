import { EducationInfo, SkillCategory, TechnicalActivity, TrainingItem, CertificationItem, ExperienceItem } from '@/types';

export const PERSONAL_INFO = {
  name: 'Mohamed Ashraf Nashat',
  shortName: 'Mohamed Ashraf',
  title: 'Software Engineer · Backend & Full-Stack Systems',
  headline: 'Computer engineering student and software engineer building distributed real-time platforms, search engines, and low-level UNIX systems.',
  location: 'Cairo, Egypt',
  email: 'mohamed.ashraf.w12345@gmail.com',
  phone: '+201030709699',
  linkedin: 'https://linkedin.com/in/Mohamed-Ashraf',
  github: 'https://github.com/MohamedAshrf6623',
  telegram: 'https://t.me/+201030709699',
  cvUrl: 'https://drive.google.com/file/d/1q3hoE0uJLEMPUaMwI8D40ykO6Uf_xGSF/view?usp=drivesdk',
  languages: [
    { name: 'English', proficiency: 'Intermediate Proficiency' },
  ],
};

export const EDUCATION_DATA: EducationInfo = {
  degree: 'Bachelor of Engineering',
  field: 'Computer Engineering',
  institution: 'Suez Canal University',
  gpa: '3.75',
  rank: '5th',
  period: 'October 2021 – July 2026',
  location: 'Ismailia / Cairo, Egypt',
  highlights: [
    'Class Rank: 5th in Computer Engineering cohort',
    'Cumulative GPA: 3.75 / 4.00',
    'Core foundations: Operating Systems, Computer Architecture, Data Structures & Algorithms, Database Systems, Software Engineering',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Software Engineer',
    organization: 'Inflaixus',
    organizationUrl: 'https://inflaixus.com',
    location: 'Remote',
    type: 'Engineering',
    period: 'Jan 2026 – Oct 2026',
    isActive: false,
    bullets: [
      'Built a text-to-speech (TTS) integration with AI models, streaming audio in real time over WebSockets and connecting backend services through gRPC.',
      'Deployed a radiology system to production, containerizing its services with Docker and orchestrating them with Kubernetes.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    description: 'Core programming languages across systems, backend, and web scripting',
    skills: ['C', 'C++', 'C#', 'Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Shell'],
  },
  {
    title: 'Frameworks & Technologies',
    description: 'Server frameworks, full-stack runtimes, and application libraries',
    skills: ['Node.js', 'NestJS', 'Flask', 'ASP.NET', 'Next.js', 'Bootstrap', 'SQLAlchemy'],
  },
  {
    title: 'Databases',
    description: 'Relational database management systems and document stores',
    skills: ['PostgreSQL', 'MongoDB', 'SQL Server', 'MySQL', 'SQLite'],
  },
  {
    title: 'Developer Tools & ORMs',
    description: 'Tooling, version control, IDEs, and data mapping layers',
    skills: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'TypeORM', 'MATLAB', 'Canva'],
  },
  {
    title: 'Engineering Fundamentals',
    description: 'Algorithmic reasoning, systems discipline, and clean code principles',
    skills: ['Data Structures', 'Algorithms', 'Object-Oriented Programming', 'Problem Solving', 'Testing', 'Debugging'],
  },
];

export const TECHNICAL_FOCUS_AREAS = [
  {
    id: 'backend-engineering',
    title: 'Backend Engineering & REST APIs',
    description: 'Architecting robust server applications with Node.js, Express, NestJS, Flask, and ASP.NET. Designing clean RESTful contracts, secure authentication schemas, middleware pipelines, and rate limiting.',
    evidence: 'Supported by Natours (Node/Express API with role-based auth & security middlewares), Talkie (backend service architecture), and Edu Management System (ASP.NET MVC).',
    badge: 'Backend Core',
  },
  {
    id: 'fullstack-realtime',
    title: 'Full-Stack & Real-Time Systems',
    description: 'Engineering unified client-server architectures with Next.js, React, and TypeScript paired with event-driven WebSockets and Socket.io for instantaneous bidirectional messaging.',
    evidence: 'Demonstrated in Talkie (Next.js, TypeScript, PostgreSQL, TypeORM, and real-time Socket.io chat room coordination).',
    badge: 'Real-Time',
  },
  {
    id: 'search-ir',
    title: 'Search Engines & Information Retrieval',
    description: 'Implementing full-cycle search architectures from multi-threaded web crawling and HTML parsing to inverted indexing, positional and phrase queries, TF-IDF ranking, and PageRank graph algorithms.',
    evidence: 'Demonstrated in Nexus-Engine (Python, Flask, MongoDB, React, NLP tokenization, inverted index, PageRank, query caching).',
    badge: 'Algorithms & IR',
  },
  {
    id: 'systems-programming',
    title: 'Systems Programming & OS Concepts',
    description: 'Developing low-level software in C leveraging direct UNIX system calls, process creation and lifecycle management (fork, execvp, wait), standard I/O redirection, and inter-process communication with pipes.',
    evidence: 'Implemented in Linux Shell (C implementation with custom parsing, fork/execvp execution, dup2 piping, and history tracking).',
    badge: 'Low-Level C',
  },
  {
    id: 'version-control',
    title: 'Custom Tooling & Version Control Systems',
    description: 'Building custom developer tools with CLI design, internal repository directory structures, staging areas, tree commit history, and branching/merging mechanics.',
    evidence: 'Implemented in Gitsh (Python CLI custom version control tool managing .gitsh storage, commits, and branching).',
    badge: 'Developer Tooling',
  },
  {
    id: 'databases',
    title: 'Database Design & Relational Modeling',
    description: 'Designing relational schemas with PostgreSQL, SQL Server, and MySQL, alongside document data modeling with MongoDB. Implementing ORM mappings (TypeORM, Entity Framework, SQLAlchemy) and geospatial queries.',
    evidence: 'Applied across PostgreSQL (Talkie), MongoDB & Mongoose (Nexus-Engine, Natours), and SQL Server (Edu Management System).',
    badge: 'Data Systems',
  },
  {
    id: 'problem-solving',
    title: 'Algorithmic Problem Solving & Competitive Programming',
    description: 'Strong foundation in algorithmic complexity, graph theory, dynamic programming, and data structures sharpened through active competitive programming training with ICPC community.',
    evidence: 'Active Competitive Programmer in ICPC Suez Canal Community and top 5th class rank at Suez Canal University Computer Engineering.',
    badge: 'Algorithms',
  },
];

export const TRAINING_EXPERIENCE: TrainingItem[] = [
  {
    title: 'ITI .NET Summer Training',
    institution: 'Information Technology Institute (ITI)',
    type: 'Summer Training',
    description: 'Intensive engineering training covering modern .NET software development, C#, object-oriented principles, and enterprise database integration.',
  },
  {
    title: 'NTI AI Summer Training',
    institution: 'National Telecommunication Institute (NTI)',
    type: 'Summer Training',
    description: 'Technical curriculum covering foundational artificial intelligence, machine learning concepts, and practical computational models.',
  },
  {
    title: 'ITI Cloud Architecture Summer Training',
    institution: 'Information Technology Institute (ITI)',
    type: 'Summer Training',
    description: 'Comprehensive training focused on cloud architectural fundamentals, infrastructure principles, and scalable system patterns.',
  },
  {
    title: 'NTI Cloud Architecture Summer Training',
    institution: 'National Telecommunication Institute (NTI)',
    type: 'Summer Training',
    description: 'Specialized training covering cloud computing paradigms, distributed resources, and infrastructure architecture.',
  },
  {
    title: 'Impact AI Summer Training',
    institution: 'Impact',
    type: 'Summer Training',
    description: 'Applied technical program covering artificial intelligence and applied problem solving.',
  },
  {
    title: 'Node.js, Express, MongoDB & More',
    institution: 'Udemy',
    type: 'Professional Course',
    description: 'In-depth full-stack backend development covering REST API design, authentication, MongoDB data modeling, security best practices, and server architecture.',
  },
];

export const TECHNICAL_ACTIVITIES: TechnicalActivity[] = [
  {
    role: 'Competitive Programmer',
    organization: 'ICPC Suez Canal Community',
    location: 'Ismailia',
    focus: 'Practicing advanced algorithms, data structures, dynamic programming, graph traversal, and time/space complexity optimization in competitive programming contests.',
  },
  {
    role: 'Backend Member',
    organization: 'Microsoft Student Club SCU',
    location: 'Suez Canal University',
    focus: 'Collaborating on technical backend engineering concepts, server-side design discussions, and software engineering practices within the student developer community.',
  },
  {
    role: 'AI Technical Member',
    organization: 'IEEE SCU',
    location: 'Ismailia',
    focus: 'Participating in technical workshops, peer discussions, and student engineering initiatives covering AI principles and computer science technologies.',
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    title: 'ITI .NET Summer Training',
    issuer: 'Information Technology Institute (ITI)',
  },
  {
    title: 'NTI AI Summer Training',
    issuer: 'National Telecommunication Institute (NTI)',
  },
  {
    title: 'ITI Cloud Architecture Summer Training',
    issuer: 'Information Technology Institute (ITI)',
  },
  {
    title: 'NTI Cloud Architecture Summer Training',
    issuer: 'National Telecommunication Institute (NTI)',
  },
  {
    title: 'Impact AI Summer Training',
    issuer: 'Impact',
  },
  {
    title: 'Node.js, Express, MongoDB & More',
    issuer: 'Udemy',
  },
];
