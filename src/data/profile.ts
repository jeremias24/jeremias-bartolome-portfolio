/**
 * Everything the site says about you, in one place.
 *
 * Updating the portfolio is meant to be an edit to THIS file only: the
 * sections read from it and render whatever is here. Add a skill, a job or a
 * project and it shows up; remove one and it is gone.
 *
 * ATS / recruiter notes: section names, job titles and skill names use the
 * standard spellings recruiters search for ("React.js", "Microsoft SQL
 * Server", "Work Experience"), and match the resume word for word.
 */
import {
  Brain,
  Briefcase,
  Cloud,
  Code,
  Cpu,
  Database,
  DeviceMobile,
  type Icon,
  Stack,
} from '@phosphor-icons/react'

export const profile = {
  name: 'Jeremias Bartolome, MIT',
  role: 'Software Engineer',
  /** Shown under the name in the hero. Mirrors the resume's profile. */
  tagline:
    'Software engineer and IT specialist with 8+ years across the semiconductor, electronics, automotive and mold industries. I build secure, reliable web, mobile and AI solutions that automate processes, strengthen controls and support business growth.',
  /** Base path: -480/-960 .webp and .jpg versions sit beside it. */
  photo: '/media/images/jeremias-bartolome',
  /** Years of experience, shown as "8+" with a count-up. */
  yearsExperience: 8,
  location: 'Calamba City, Laguna, Philippines',
  /** Leave empty to hide the email buttons. */
  email: 'jerryaxe45@gmail.com',
  /**
   * Show employer names in Work Experience. Set to false to show each job's
   * industry instead (e.g. "Automotive manufacturer").
   */
  showEmployers: true,
}

/** Industries worked in - the hero shows the count. */
export const industries = ['Semiconductor', 'Electronics', 'Automotive', 'Mold']

export const about: string[] = [
  "I'm a software engineer with over eight years in manufacturing companies, across semiconductor, electronics, automotive and mold. Most of what I build is the software a plant or office runs on: approval workflows, e-signatures, reporting and dashboards that replace manual and paper-based processes.",
  'I started in IT support and MIS, then moved into development with CodeIgniter, jQuery and SQL. Today I work mainly in React with TypeScript on the front end, Laravel or FastAPI on the back end, and Oracle, SQL Server or MySQL for data, with everything shipped in containers.',
  'Outside business systems I work on computer vision (YOLOv8 object detection) and IoT with ESP32, Arduino and Raspberry Pi. In July 2026 I earned my Master in Information Technology from Laguna State Polytechnic University, with a thesis that applies machine learning and optical microscopy to automotive paint analysis.',
]

export interface SkillGroup {
  title: string
  icon: Icon
  summary: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: Code,
    summary: 'Typed, accessible interfaces with a shared design system.',
    skills: [
      'React.js',
      'TypeScript',
      'JavaScript',
      'Vue.js',
      'Vite',
      'Tailwind CSS',
      'Base UI',
      'TanStack Table',
      'React Flow',
    ],
  },
  {
    title: 'Backend',
    icon: Stack,
    summary: 'REST APIs, authentication and business rules.',
    skills: [
      'PHP',
      'Laravel',
      'Laravel Sanctum',
      'Python',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'Tortoise ORM',
      'CodeIgniter',
      'Node.js',
      'REST API design',
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    summary: 'Relational databases, from schema design to stored procedures.',
    skills: [
      'Oracle SQL',
      'Oracle PL/SQL',
      'Oracle APEX',
      'Microsoft SQL Server (MSSQL)',
      'MySQL',
      'MariaDB',
      'PostgreSQL',
      'Redis',
    ],
  },
  {
    title: 'Mobile',
    icon: DeviceMobile,
    summary: 'Field and shop-floor apps on Android and iOS.',
    skills: ['React Native', 'Expo', 'Kotlin'],
  },
  {
    title: 'AI & ML',
    icon: Brain,
    summary: 'Computer vision, forecasting and LLMs in real products.',
    skills: [
      'Computer Vision',
      'Object Detection (YOLOv8)',
      'Machine Learning',
      'pandas',
      'scikit-learn',
      'Ollama (local LLMs)',
      'Claude Code',
    ],
  },
  {
    title: 'DevOps',
    icon: Cloud,
    summary: 'Containerised from development to production.',
    skills: [
      'Git',
      'GitLab',
      'Docker',
      'Podman',
      'Kubernetes (k3s)',
      'Nginx',
      'Traefik',
      'Caddy',
      'VPS hosting',
      'Linux',
    ],
  },
  {
    title: 'IoT & Embedded',
    icon: Cpu,
    summary: 'Sensors and edge devices wired into business systems.',
    skills: ['ESP32', 'Arduino', 'Raspberry Pi', 'Orange Pi'],
  },
  {
    title: 'IT & ERP',
    icon: Briefcase,
    summary: 'Infrastructure and enterprise systems from my IT years.',
    skills: ['SAGE 300', 'ERIC ERP', 'Cisco Meraki', 'Kaspersky', 'Acronis'],
  },
]

/** Where the stack started - shown small, to show the progression. */
export const earlierSkills = ['CodeIgniter', 'jQuery', 'Vue 2', 'JavaScript (ES5)']

/** Real experience, but not the current focus - shown apart from the filter. */
export const otherSkills = [
  'AutoCAD',
  'Autodesk 3ds Max',
  'Autodesk Maya',
  '3D modeling',
  'Graphic design',
]

export const softSkills = [
  'Team collaboration',
  'Problem solving',
  'Time management',
  'Technical training',
]

export const languages = ['English (fluent)', 'Tagalog (fluent)']

export interface Job {
  role: string
  company: string
  /** Shown instead of the company when profile.showEmployers is false. */
  industry: string
  period: string
  /** e.g. "Part-time" - shown as a badge. Omit for full-time roles. */
  type?: string
  points: string[]
  stack: string[]
}

export const experience: Job[] = [
  {
    role: 'Software Engineer II',
    company: 'Isuzu Philippines Corporation',
    industry: 'Automotive manufacturer',
    period: '2022 – Present',
    points: [
      'Develop and maintain internal business systems across departments, replacing manual and paper-based processes.',
      'Build approval workflows, e-signature integrations, reports and dashboards that improve efficiency and accountability.',
      'Gather requirements with users and deliver secure, tested releases on web and mobile.',
      'Modernized the stack from Vue 2 and CodeIgniter to React with TypeScript, Laravel and FastAPI, on a shared front-end design system.',
      'Containerized services with Docker, Nginx and Traefik so development, UAT and production run the same images.',
      'Collaborate with cross-functional teams on system testing and documentation.',
    ],
    stack: ['React.js', 'TypeScript', 'Laravel', 'FastAPI', 'Oracle', 'Docker'],
  },
  {
    role: 'IoT Trainer',
    company: 'Electo-Digital Crafts',
    industry: 'Technology training',
    period: 'Sep 2026 – Oct 2026',
    type: 'Part-time',
    points: [
      'Facilitated hands-on IoT training, "Building Smart and Connected Systems with ESP32", at Laguna University.',
      'Guided participants to build a working IoT node from scratch: reading sensors (DHT11, ADC) and driving outputs (OLED, LEDs, buzzers).',
      'Taught sending live telemetry over Wi-Fi to a PHP REST API and MariaDB, and displaying the JSON response back on the device.',
      'Covered the full CRUD cycle and layer-by-layer troubleshooting, from hardware to API to database.',
    ],
    stack: ['ESP32', 'DHT11', 'OLED', 'Wi-Fi', 'PHP', 'REST API', 'MariaDB'],
  },
  {
    role: 'Programmer Analyst',
    company: 'Amkor Technology Philippines',
    industry: 'Semiconductor manufacturer',
    period: '2021 – 2022',
    points: [
      'Developed and implemented program initiatives to ensure compliance and optimal system performance.',
      'Resolved issues and refined systems to meet evolving requirements.',
      'Built applications with CodeIgniter, Laravel, jQuery, JavaScript and SQL, including functions, indexes and stored procedures.',
    ],
    stack: ['CodeIgniter', 'Laravel', 'jQuery', 'JavaScript', 'SQL', 'T-SQL'],
  },
  {
    role: 'IT Staff',
    company: 'Gunma Gohkin Philippines Corporation',
    industry: 'Mold manufacturer',
    period: '2019 – 2021',
    points: [
      'Led IT systems, MIS and infrastructure setup using Cisco Meraki, Kaspersky and Acronis.',
      'Developed and deployed web and ERP solutions, including SAGE 300, ERIC ERP and custom PHP applications (IDAS, FGWIP) built with CodeIgniter and JavaScript.',
    ],
    stack: [
      'CodeIgniter 3',
      'JavaScript',
      'SAGE 300',
      'ERIC ERP',
      'Cisco Meraki',
      'Acronis',
      'QNAP-NAS',
    ],
  },
  {
    role: 'MIS Analyst',
    company: 'P-Vision Electronics Solutions Inc.',
    industry: 'Electronics manufacturer',
    period: '2019',
    points: ['Built a project management system with CodeIgniter (PHP).'],
    stack: ['CodeIgniter', 'PHP', 'MySQL', 'cPanel'],
  },
  {
    role: 'Technical Support',
    company: 'Applied Machining Corporation',
    industry: 'Precision machining',
    period: '2018 – 2019',
    points: [
      'Provided technical support and graphic design.',
      'Encoded, analyzed and cleansed ERP data.',
    ],
    stack: [
      'ERP data',
      'Technical support',
      'Microsoft Active Directory',
      'Microsoft Server 2007',
    ],
  },
]

export interface Education {
  degree: string
  school: string
  period: string
  thesis?: string
}

export const education: Education[] = [
  {
    degree: 'Master in Information Technology',
    school: 'Laguna State Polytechnic University',
    period: '2021 – 2026 · Graduated July 2026',
    thesis:
      'Development of a Data-Driven Quality Assurance System for Automotive Paint Analysis: Leveraging Machine Learning and Optical Microscopy for Layer Identification and Material Classification to Aid Car Buyers',
  },
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'Laguna College of Business and Arts',
    period: '2012 – 2017',
    thesis: 'Hardwood Species Growth and Development Simulation',
  },
]

export interface Certification {
  name: string
  /** Who issued or assessed it (e.g. TESDA). */
  issuer: string
  /** Where it was taken - training center or employer. Shown when set. */
  via?: string
  /** Shown when set. */
  year?: string
}

/**
 * Vocational training and TESDA certificates, newest first. Shown under
 * Education. The Calamba center was renamed between 2007 and 2017, so each
 * entry keeps the name it had at the time.
 */
export const certifications: Certification[] = [
  {
    name: 'Computer Programming NC IV',
    issuer: 'TESDA',
    via: 'Amkor Technology Philippines',
    year: '2022',
  },
  {
    name: 'Technical Drafting NC II',
    issuer: 'TESDA',
    via: 'Calamba Manpower and Youth Center',
    year: '2017',
  },
  {
    name: 'Advanced Electronics',
    issuer: 'Calamba Manpower and Development Center',
    year: '2007',
  },
  {
    name: 'Basic Electronics',
    issuer: 'Calamba Manpower and Development Center',
    year: '2007',
  },
]

export interface Publication {
  title: string
  role: 'Author' | 'Co-author'
  status: 'Published' | 'Publication in progress'
  /** Journal or conference, shown when set. */
  venue?: string
  /** Link to the paper, shown when set. */
  href?: string
}

// TODO(jeremias): add the journal/conference (venue) and link (href) for the
// published paper - both appear automatically once filled in.
export const publications: Publication[] = [
  {
    title:
      'Online Emergency Response Management System for City Disaster Risk Reduction Management Office of Calamba City, Laguna',
    role: 'Co-author',
    status: 'Published',
  },
  {
    title:
      'Development of a Data-Driven Quality Assurance System for Automotive Paint Analysis: Leveraging Machine Learning and Optical Microscopy for Layer Identification and Material Classification to Aid Car Buyers',
    role: 'Author',
    status: 'Publication in progress',
  },
]

export type ProjectCategory =
  'Business systems' | 'Mobile' | 'AI' | 'IoT' | 'Platform & tools'

export interface Project {
  title: string
  category: ProjectCategory
  description: string
  stack: string[]
  /** My own project (not built for an employer). */
  personal?: boolean
  /** Academic research (thesis). */
  thesis?: boolean
  href?: string
  /** Shown when the card is opened. */
  highlights: string[]
}

/**
 * Order matters: the first nine show before "Show all".
 * Employer systems use descriptive names only - no company or internal
 * system names, screenshots or infrastructure details.
 */
export const projects: Project[] = [
  {
    title: 'Budget & Actuals Management',
    category: 'Business systems',
    description:
      'Departments prepare budgets per cost center and account, send them for e-signature approval, load monthly actuals and compare budget against actual.',
    stack: ['React 19', 'TypeScript', 'Laravel 12', 'FastAPI', 'Redis', 'Oracle'],
    highlights: [
      'Budgets per cost center and account, with versioned cost centers',
      'E-signature approvals: integrated with the company approval platform, which returns each decision to the system',
      'Monthly actuals and budget vs actual analytics',
      'Excel import and export, templates and module locks',
    ],
  },
  {
    // TODO(jeremias): add the stack (e.g. Laravel / CodeIgniter, MySQL) and the year.
    title: 'Computer Parts E-Commerce & Inventory',
    category: 'Business systems',
    description:
      'An online store and inventory system for a computer parts retailer, with a PC builder that suggests a complete desktop set as the customer picks parts.',
    stack: ['E-commerce', 'Inventory management', 'Laravel 10', 'Vue 3'],
    highlights: [
      'Online catalog and ordering for computers and parts',
      'Inventory management for stock in and stock out',
      'PC build auto-suggestion: proposes the remaining parts to complete a desktop set',
      'Helps customers assemble a full desktop without knowing every part',
    ],
  },
  {
    title: 'Single Sign-On Portal & User Management',
    category: 'Business systems',
    description:
      'Employees sign in once and open every system they have access to. Administrators manage users, roles and per-system access in one place.',
    stack: ['Laravel 10', 'Vue 3', 'Oracle', 'React Native'],
    highlights: [
      'One sign-in for all connected business systems',
      'Users, roles and system access managed centrally',
      'Token hand-off so each system trusts the portal sign-in',
      'Mobile version built with React Native and Expo',
    ],
  },
  {
    title: 'Vehicle Pre-Delivery Inspection',
    category: 'Mobile',
    description:
      'Inspectors start, edit and submit vehicle inspections on a phone; the results land in the web system that tracks them.',
    stack: ['React Native', 'Expo', 'FastAPI', 'Redis', 'Laravel', 'Oracle'],
    highlights: [
      'Mobile inspection flow: start, edit and submit',
      'Device sign-in with sliding 90-day sessions in Redis',
      'FastAPI service between the app and the core database',
      'Web system for review and reporting',
    ],
  },
  {
    title: 'Conversational AI Assistant',
    category: 'AI',
    description:
      'A chat assistant that answers staff questions using a locally hosted LLM, with intent detection, conversation memory and an admin console.',
    stack: ['FastAPI', 'Ollama', 'Redis', 'React 19', 'TypeScript'],
    highlights: [
      'Runs on a local LLM through Ollama, so no data leaves the network',
      'Intent detection and conversation memory',
      'Feedback capture to improve answers',
      'Admin console with chat logs and service status',
    ],
  },
  {
    // TODO(jeremias): add the stack and 2-3 specifics (who uses it, what it answers).
    title: 'Municipal Conversational Assistant',
    category: 'AI',
    description: 'A conversational AI assistant built for a municipal government.',
    stack: ['Conversational AI', 'Laravel 10', 'Vue 3'],
    highlights: [
      'Built for a local government unit',
      'Chat-based conversational interface',
    ],
  },
  {
    // TODO(jeremias): add the board (ESP32?) and the software stack.
    title: 'ROMA-IoT',
    category: 'IoT',
    description:
      'Room monitoring for a resort: door and human-presence sensors in each room update a live dashboard and log housekeeping time for cleaners automatically.',
    stack: [
      'IoT',
      'Door sensors',
      'Presence sensors',
      'Live dashboard',
      'MQQT',
      'FastAPI',
      'C++',
    ],
    highlights: [
      'Door sensor on each room reports when it opens and closes',
      'Human-presence sensor detects whether someone is in the room',
      'Live dashboard shows every room’s status as it changes',
      'Cleaners’ time in each room is recorded automatically, with no manual logging',
    ],
  },
  {
    title: 'IT Asset & Inventory Management',
    category: 'Business systems',
    description:
      'Tracks hardware and software assets for the IT department, with sign-in through the single sign-on portal.',
    stack: ['React 19', 'TypeScript', 'FastAPI', 'Oracle', 'MySQL'],
    highlights: [
      'Inventory of hardware and software assets',
      'Single sign-on with per-system access checks',
      'HttpOnly session cookies; no tokens in the browser',
      'React UI built on the Sphnix Fluix template',
    ],
  },
  {
    title: 'Canteen Ordering App',
    category: 'Mobile',
    description:
      'Employees order meals from their phone against their meal allowance, and see their balance and pending orders.',
    stack: ['React Native', 'Expo', 'FastAPI', 'Tortoise ORM'],
    highlights: [
      'Orders checked against the remaining meal allowance',
      'Balances exclude voided transactions',
      'Pending orders count toward the limit before they are served',
    ],
  },
  {
    title: 'Automotive Paint Analysis QA System',
    category: 'AI',
    thesis: true,
    description:
      'My Master’s thesis: a data-driven quality assurance system that uses machine learning and optical microscopy to identify automotive paint layers and classify their materials, to help car buyers.',
    stack: [
      'Machine Learning',
      'Computer Vision',
      'Optical Microscopy',
      'Python',
      'Flask',
    ],
    highlights: [
      'Paint layer identification from optical microscope images',
      'Material classification with machine learning',
      'Data-driven quality assurance for car buyers',
      'Master in Information Technology thesis, 2026',
    ],
  },
  {
    title: 'Stock Forecasting',
    category: 'AI',
    personal: true,
    description:
      'Forecasts share-price direction and an 80% price range N trading days ahead, and explains the forecast in a chat panel backed by a local LLM.',
    stack: ['React 19', 'FastAPI', 'pandas', 'scikit-learn', 'Redis', 'Ollama'],
    highlights: [
      'Direction forecast plus an 80% price range N trading days ahead',
      'Models trained with pandas and scikit-learn',
      'Chat panel that explains a forecast, backed by a local Ollama model',
      'Redis alongside the FastAPI service',
    ],
  },
  {
    title: 'Self-Hosted Container Platform',
    category: 'Platform & tools',
    description:
      'One Linux host running every app in containers behind a Traefik gateway, each under its own path, with shared databases and a local LLM.',
    stack: ['Docker', 'Traefik v3', 'Nginx', 'Ubuntu', 'MySQL', 'Ollama'],
    highlights: [
      'Traefik routes each app to its own subpath on one host',
      'Dev, UAT and production compose files',
      'Shared MySQL, Redis and Ollama services',
      'Documented VPS setup from a fresh Ubuntu server',
    ],
  },
  {
    title: 'Service Job Orders & Dealer Claims',
    category: 'Business systems',
    description:
      'Job orders for customer vehicles (periodic maintenance and general jobs) and the dealer claims raised against them, with e-signature approvals and PDF reports.',
    stack: ['Laravel 10', 'Sanctum', 'Vue 3', 'TypeScript', 'Vite'],
    highlights: [
      'Job orders for staff, claims for dealers, in one system',
      'Customers, vehicles, mileage and attachments',
      'E-signature approvals through an integration with the company approval platform',
      'Printable PDF reports',
    ],
  },
  {
    title: 'Vehicle Booking',
    category: 'Business systems',
    description:
      'Employees request company vehicles; requests go through approval and produce printable trip tickets and Excel reports.',
    stack: ['Vue 3', 'Laravel 10', 'Sanctum', 'dompdf', 'Laravel Excel'],
    highlights: [
      'Request, approve and schedule company vehicles',
      'Printable trip tickets generated as PDF',
      'Excel exports for reporting',
    ],
  },
  {
    title: 'Waste Monitoring',
    category: 'Business systems',
    description:
      'Records hazardous and non-hazardous waste leaving the plant, links each entry to its gate pass, and produces the periodic waste reports.',
    stack: ['CodeIgniter', 'PHP', 'MySQL', 'Nginx'],
    highlights: [
      'Waste transactions tied to gate passes',
      'Reports by year and waste type',
      'Excel export of compliance reports',
      'Maintenance of items, signatories and report settings',
    ],
  },
  {
    title: 'Gate Pass System',
    category: 'Business systems',
    description:
      'Requests and approvals for items leaving the premises, with approver views and reports.',
    stack: ['PHP', 'JavaScript'],
    highlights: [
      'Request, approve or reject gate passes',
      'Approver queue and request details',
      'Reports for approvers and administrators',
    ],
  },
  {
    title: 'Treasury & Invoicing',
    category: 'Business systems',
    description:
      'Invoicing, receivables, payables, sales orders and e-invoicing for the finance team.',
    stack: ['CodeIgniter', 'PHP', 'JavaScript'],
    highlights: [
      'Invoices, receivables and payables',
      'Sales orders and a discount calculator',
      'E-invoicing support',
      'Printable documents and reports',
    ],
  },
  {
    title: 'Inventory Disposal Portal',
    category: 'Business systems',
    description: 'Keeps the records for inventory approved for destruction or disposal.',
    stack: ['Laravel', 'Vue 2', 'Oracle'],
    highlights: [
      'Disposal records with supporting details',
      'Runs behind the shared Traefik gateway',
    ],
  },
  {
    title: 'Finished Goods & Work in Process',
    category: 'Business systems',
    description:
      'Tracks finished goods and work-in-process inventory for a Production Planning and Control department.',
    stack: ['CodeIgniter', 'PHP', 'JavaScript', 'SQL'],
    highlights: [
      'Finished goods and work-in-process records in one system',
      'Built for the Production Planning and Control team',
      'Custom PHP application on CodeIgniter',
    ],
  },
  {
    title: 'Project Management System',
    category: 'Business systems',
    description:
      'A web system for planning and tracking projects, built for an electronics manufacturer.',
    stack: ['CodeIgniter', 'PHP', 'MySQL'],
    highlights: [
      'Projects and their progress tracked in one place',
      'Built with CodeIgniter (PHP)',
    ],
  },
  {
    title: 'Flowmira',
    category: 'Platform & tools',
    personal: true,
    description:
      'A template-driven diagram editor for process-improvement and software work.',
    stack: ['React', 'TypeScript', 'React Flow', 'FastAPI', 'PostgreSQL'],
    highlights: [
      'Template-driven diagrams on React Flow',
      'FastAPI + SQLAlchemy backend, SQLite or PostgreSQL',
      'Strict TypeScript front end on Vite and Tailwind v4',
    ],
  },
  {
    title: 'Ergon',
    category: 'Platform & tools',
    personal: true,
    description:
      'A work and accomplishment tracker: one list per system that is both the to-do list and the record of what got done.',
    stack: ['React', 'TypeScript', 'Tailwind v4', 'CodeIgniter 4'],
    highlights: [
      'Pending work per system, copyable as plain bullets for chat',
      'Accomplishments logged as items are finished',
      'Period reports as text or Excel',
      'Built-in guide on planning, tracking and reporting work',
    ],
  },
  {
    title: 'Skill Manager',
    category: 'Platform & tools',
    personal: true,
    description:
      'A web app to browse, install, link and remove the skills used by an AI coding assistant.',
    stack: ['React 19', 'TypeScript 6', 'Vite 8', 'FastAPI', 'SQLAlchemy 2'],
    highlights: [
      'Searchable library with a global on/off switch per skill',
      'Install from a GitHub URL or a local folder',
      'Link, unlink, move and delete without touching the terminal',
      'One-command setup on a new machine',
    ],
  },
  {
    title: 'Sphnix Fluix',
    category: 'Platform & tools',
    personal: true,
    description:
      'A React 19 + Laravel 13 starter: Sanctum cookie auth, design tokens with light and dark themes, data tables, forms and a command palette. This site is built on its design system.',
    stack: ['React 19', 'Vite 8', 'Tailwind v4', 'Base UI', 'Laravel 13'],
    highlights: [
      'Sanctum cookie and token auth, with a mock mode for UI work',
      'Design tokens with WCAG AA contrast in light and dark',
      'Data tables, forms, toasts and a command palette',
      'Dev proxy that removes CORS from local development',
    ],
  },
  {
    title: 'Sphnix',
    category: 'Mobile',
    personal: true,
    description:
      'A reference full-stack CRUD app: a FastAPI backend with a React Native mobile client.',
    stack: ['FastAPI', 'Pydantic v2', 'Tortoise ORM', 'MySQL', 'Redis', 'React Native'],
    highlights: [
      'Sign-in plus item CRUD, end to end',
      'Aerich migrations on Tortoise ORM',
      'Python 3.13 and Pydantic v2',
      'Expo mobile client',
    ],
  },
  {
    title: 'Laravel 13 API Starter',
    category: 'Platform & tools',
    personal: true,
    description:
      'A clean, API-only Laravel 13 backend starter that follows standard Eloquent conventions.',
    stack: ['Laravel 13', 'PHP 8.3', 'MySQL 8', 'Sanctum'],
    highlights: [
      'API routes and controllers ready to extend',
      'Models, observers and migrations ready to copy',
      'Sanctum API authentication',
    ],
  },
  {
    title: 'Cost Center Seed Generator',
    category: 'Platform & tools',
    description:
      'A containerised Jupyter notebook that turns a cost-center spreadsheet into SQL seed data.',
    stack: ['Python', 'Jupyter', 'pandas', 'Docker'],
    highlights: [
      'Reads the Excel file and writes the seed SQL',
      'Runs in Docker, so nothing to install',
    ],
  },
]

export interface Social {
  label: string
  href: string
}

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/jeremias24' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jeremias-bartolome-mit-50244696/',
  },
  { label: 'X (Twitter)', href: 'https://twitter.com/JBartolome63977' },
  { label: 'Facebook', href: 'https://www.facebook.com/jeremias.bartolome/' },
]
