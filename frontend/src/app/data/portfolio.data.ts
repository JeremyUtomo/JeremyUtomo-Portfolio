export interface ExperienceItem {
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
}

export interface ProjectCaseStudy {
  index: string;
  title: string;
  category: string;
  role: string;
  period: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  tags: string[];
}

export interface PersonalProjectHighlight {
  label: string;
  detail: string;
}

export interface PersonalProject {
  index: string;
  name: string;
  tagline: string;
  category: string;
  period: string;
  status: string;
  audience: string;
  role: string;
  collaboration?: string;
  summary: string;
  highlights: PersonalProjectHighlight[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoPrivate?: boolean;
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status?: string;
  details: string;
}

export const PROFILE = {
  name: 'Jeremy Utomo',
  role: 'R&D Software Engineer',
  location: 'Netherlands',
  email: 'hujeremy@icloud.com',
  linkedin: 'https://www.linkedin.com/in/jeremy-utomo-234506252/',
  github: 'https://github.com/JeremyUtomo',
  cvPath: 'assets/Jeremy_Utomo_CV.pdf',
  cvFileName: 'Jeremy_Utomo_CV.pdf',
  statusLine: 'R&D Software Engineer at Observator Instruments',
  nextStep: 'Starting Pre-Master & MSc Software Engineering at UvA (Feb 2027)',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Observator Instruments',
    role: 'R&D Software Engineer',
    type: 'Full-time',
    period: 'Sep 2026 — Present',
    location: 'Netherlands',
    current: true,
    summary:
      'Working on cross-platform installation and packaging for Windows and Linux environments, alongside building a monitoring solution for the core software platform.',
    highlights: [
      'Maintain and develop Windows installers using Inno Setup alongside Linux installation and packaging workflows.',
      'Developing a monitoring project integrated with the main product to improve operational visibility and diagnostics.',
    ],
    tags: ['Inno Setup', 'Windows Packaging', 'Linux Installation', 'System Monitoring', 'R&D'],
  },
  {
    company: 'Hollander Techniek',
    role: 'Mobile & Systems Developer',
    type: 'Graduation Internship',
    period: 'Feb 2026 — Jun 2026',
    location: 'Netherlands',
    summary:
      'Built a mobile control interface for the Unitree G1 humanoid robot and experimented with Reinforcement Learning locomotion policies in Isaac Lab.',
    highlights: [
      'Developed a cross-platform interface in .NET Blazor to send commands and display live telemetry from the Unitree G1.',
      'Connected the application layer to Python nodes running on ROS2 for real-time robot control and state feedback.',
      'Experimented with Reinforcement Learning in Isaac Lab to train walking policies for normal and challenging terrain (stairs, inclines, rough surfaces), validating sim2sim transfer and building a sim2real workflow.',
      'Configured a CI/CD pipeline to automate builds and keep deployments consistent across iterations.',
    ],
    tags: ['.NET Blazor', 'C#', 'Python', 'ROS2', 'Isaac Lab', 'Reinforcement Learning', 'CI/CD'],
  },
  {
    company: 'Sensible Health',
    role: 'Frontend & DevOps Developer',
    type: 'Internship',
    period: '2024 — 2025',
    location: 'Netherlands',
    summary:
      'Worked on a MedTech mobile application interfacing with a Continuous Glucose Monitor over Bluetooth Low Energy (BLE).',
    highlights: [
      'Implemented a custom native Flutter plugin written in Swift (iOS) and Kotlin (Android) to handle BLE communication with the CGM hardware.',
      'Built an automated CI/CD pipeline running unit tests on every change to catch regressions early.',
    ],
    tags: ['Flutter', 'Swift', 'Kotlin', 'BLE', 'CI/CD'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    index: '01',
    title: 'Cloud Storage Integration & Multi-Repo CI/CD Architecture',
    category: 'Backend & Cloud',
    role: 'Cloud & DevOps Engineer',
    period: '2025 — 2026',
    summary:
      'Extended a Spring Boot and Angular application with AWS S3 object storage, researched Kubernetes orchestration, and wired multi-repository CI/CD workflows.',
    problem:
      'An existing full-stack application needed scalable external file storage and a way to coordinate builds across separate repositories without manual deployment steps.',
    approach:
      'Integrated AWS S3 buckets into the Spring Boot backend and Angular frontend, authored YAML CI/CD pipelines to link external repositories into a unified delivery flow, and evaluated Kubernetes (K8s) deployment patterns for container orchestration.',
    outcome:
      'Replaced ad-hoc asset handling with S3-backed storage, established automated multi-repo build integration, and produced practical Kubernetes research to guide container adoption.',
    tags: ['AWS S3', 'Kubernetes', 'Spring Boot', 'Angular', 'YAML CI/CD'],
  },
  {
    index: '02',
    title: 'Digital Trauma Therapy Platform (SPINE NGO)',
    category: 'Full-Stack Web',
    role: 'Full-Stack Developer',
    period: '2024',
    summary:
      'Digitized a paper-based trauma therapy workflow into a secure web application so therapists can guide multiple clients remotely.',
    problem:
      'SPINE NGO relied on paper-based therapy materials that were difficult to scale and restricted therapists to in-person sessions with limited client throughput.',
    approach:
      'Built a full-stack web platform using Java Spring Boot, Angular, and PostgreSQL in an Agile/Scrum team. Implemented authenticated access control, automated email notifications, and structured unit/integration test coverage.',
    outcome:
      'Delivered a working remote therapy platform that allowed therapists to onboard, track, and support multiple clients online with reliable authentication and automated correspondence.',
    tags: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL'],
  },
  {
    index: '03',
    title: 'Autonomous Object Manipulation on Unitree G1',
    category: 'Robotics',
    role: 'Robotics Software Engineer',
    period: '2025',
    summary:
      'Programmed a Unitree G1 humanoid robot during my Windesheim robotics minor to detect, pick up, transport, and place bottles autonomously.',
    problem:
      'Executing end-to-end object manipulation on a bipedal humanoid robot requires coordinating perception, path/motion logic, and actuator control reliably without human teleoperation.',
    approach:
      'Developed the autonomy pipeline in Python on top of ROS2, breaking the task into object detection, grasp execution, navigation/transport, and placement states.',
    outcome:
      'Demonstrated autonomous bottle pick-and-place execution on physical Unitree G1 hardware, laying the technical foundation for my subsequent graduation internship at Hollander Techniek.',
    tags: ['Python', 'ROS2', 'Autonomous Systems', 'Unitree G1'],
  },
];

export const PERSONAL_PROJECTS: PersonalProject[] = [
  {
    index: '01',
    name: 'Gaggle',
    tagline: 'Collaborative group-trip planner for friends',
    category: 'Web App · PWA',
    period: '2026 — Present',
    status: 'Live · Active Users',
    audience: 'Actively used in production by real friend groups planning multi-city trips.',
    role: 'Co-creator & Full-Stack Engineer',
    collaboration: 'Co-built with a TU Delft industrial design graduate',
    summary:
      'A live, installable Progressive Web App designed for friend groups coordinating multi-city travel together. Rather than juggling spreadsheets and chat threads, everyone completes a short personality quiz, swipes through travel styles and sights, and converges on a shared route, booking checklist, and top recommendations—built and maintained for real users beyond my own trips.',
    highlights: [
      {
        label: 'Live Client-Side Route Engine',
        detail:
          'Computes multi-city routes, stays, and top-5 city recommendations live on every device from group quizzes, swipe-deck category picks, sight votes, and organiser overrides—no stale saved itineraries.',
      },
      {
        label: 'Dynamic Destinations & Bookings',
        detail:
          'Pairs hand-curated regions with an in-browser Wikivoyage, Wikidata, and Wikimedia Commons builder cached in Firestore, alongside shared stay/train/flight checklists, chunked PDF ticket previews, and private shopping lists.',
      },
      {
        label: 'Cloud, Security & Delivery',
        detail:
          'Deployed on Firebase Hosting with EU-region Cloud Firestore (europe-west4) and emulator-tested security rules, an authenticated Cloudflare Worker flight-lookup proxy, four switchable visual themes, and GitHub Actions PR previews.',
      },
    ],
    liveUrl: 'https://gaggle.jeremyutomo.com',
    liveLabel: 'gaggle.jeremyutomo.com',
    repoPrivate: true,
    tags: [
      'React 19',
      'TypeScript',
      'Vite',
      'PWA',
      'Firebase Auth',
      'Cloud Firestore',
      'Cloudflare Workers',
      'MapLibre GL',
      'Vitest',
      'GitHub Actions',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'C#', 'TypeScript', 'SQL', 'Swift / Kotlin (BLE plugins)'],
  },
  {
    category: 'Backend & Web',
    items: ['Spring Boot', 'Angular', '.NET Blazor', 'PostgreSQL', 'REST APIs', 'Automated Testing'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS (S3, CloudFront)', 'Kubernetes (K8s)', 'CI/CD (YAML)', 'Inno Setup (Windows)', 'Linux Packaging', 'Git'],
  },
  {
    category: 'Mobile & Robotics',
    items: ['Flutter', 'Bluetooth Low Energy (BLE)', 'ROS2', 'Isaac Lab (RL / Sim2Real)', 'Unitree G1 Humanoid'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Pre-Master & MSc Software Engineering',
    institution: 'University of Amsterdam (UvA)',
    period: 'Feb 2027 — Jul 2028',
    status: 'Incoming',
    details:
      'Starting the Pre-Master in Software Engineering (Feb — Jul 2027), continuing directly into the MSc Software Engineering program (Sep 2027 — Jul 2028).',
  },
  {
    degree: 'HBO Bachelor of Software Engineering',
    institution: 'Hogeschool Leiden',
    period: '2022 — 2026',
    status: 'Completed',
    details:
      'Four-year applied sciences degree focused on full-stack development, software architecture, automated testing, and team-based engineering.',
  },
  {
    degree: 'Minor in Robotics',
    institution: 'Windesheim University of Applied Sciences',
    period: '2025',
    status: 'Completed',
    details:
      'Specialization semester centered on autonomous robotics, ROS2 middleware, and real-time control of humanoid robots.',
  },
];
