export interface ProjectCase {
  id: string;
  code: string;
  title: string;
  contextType: string;
  organization: string;
  timeframe: string;
  role: string;
  outcomeSummary: string;
  problem: string;
  contribution: string[];
  tools: string[];
  constraints: string;
  learning: string;
  diagramSrc: string;
  diagramAlt: string;
  evidenceNote: string;
}

export interface ExperienceItem {
  id: string;
  code: string;
  company: string;
  team: string;
  role: string;
  duration: string;
  highlights: {
    label: string;
    detail: string;
  }[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  date: string;
  doiLabel: string;
  doiUrl: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  organizer: string;
  detail: string;
}

export const PROFILE = {
  wordmark: 'SAURAV//SAHANI',
  name: 'Saurav Sahani',
  role: 'Full Stack & DevOps Engineer',
  location: 'Bangalore, Karnataka, India',
  email: 'saurav23sahani@gmail.com',
  phone: '(+91) 8618371246',
  linkedinUrl: 'https://www.linkedin.com/in/saurav2104',
  linkedinDisplay: 'linkedin.com/in/saurav2104',
  availabilityBadge: 'B.E. CSE · 1 YR SCB GBS',
  heroEyebrow: 'INTRODUCTION · SAURAV SAHANI · BENGALURU, INDIA',
  heroValueProp:
    'Computer Science graduate and Full Stack & DevOps Engineer with 1 year of combined enterprise experience in software engineering and production support for banking applications at Standard Chartered Bank (GBS).',
  heroFootnote:
    'STANDARD CHARTERED BANK GBS BENGALURU · APPRENTICE - TECHNOLOGY (JULY 2025 – JULY 2026) · B.E. CSE (2021–2025)',
  heroExperienceCards: [
    {
      eyebrow: 'PAST EXPERIENCE 01 · 6 MONTHS (JULY 2025 – JULY 2026)',
      title: 'S2B CASH — FULL STACK DEVELOPER',
      summary:
        'Standard Chartered Bank GBS (DCDA - Chrysler Squad). Engineered React.js UI components, contributed to Java Spring Boot backend features, managed Oracle SQL data & rule ID updates, and handled Dev-to-Test delivery via Azure DevOps.',
      stack: 'REACT.JS · JAVA SPRING BOOT · ORACLE SQL · AZURE DEVOPS',
      accent: false,
    },
    {
      eyebrow: 'PAST EXPERIENCE 02 · 6 MONTHS (JULY 2025 – JULY 2026)',
      title: 'CIB INFRASTRUCTURE — DEVOPS SUPPORT',
      summary:
        'Standard Chartered Bank GBS. Automated Kubernetes & HAProxy audits in Python, built Terraform & Azure DevOps VMSS provisioning pipelines, supported CI/CD releases, and managed Dev/Staging server readiness.',
      stack: 'PYTHON · TERRAFORM · KUBERNETES · AZURE DEVOPS',
      accent: true,
    },
  ],
  summaryParagraphs: [
    'Computer Science graduate and Full Stack & DevOps Engineer with 1 year of combined enterprise experience in software engineering and production support for banking applications at Standard Chartered Bank (GBS), Bengaluru.',
    'Skilled across software development (Java, Python, Spring Boot, React.js, Oracle SQL), testing, code reviews, and cloud/DevOps systems (Azure DevOps, Linux, Terraform, Kubernetes).',
    'Experienced in technical design, troubleshooting deployment and infrastructure blockers, and collaborating with cross-functional stakeholders in fast-paced environments under strict deadlines.',
  ],
  education: {
    institution: 'Sri Venkateshwara College of Engineering, Bengaluru (VTU Belagavi)',
    degree: 'B.E. — Computer Science and Engineering',
    cgpa: '8.10',
    period: '2021–2025',
    location: 'Bangalore, KA',
  },
  hiringEssentials: {
    audienceFocus: 'Hiring teams for Full Stack (Java / React.js) or DevOps / Cloud Infrastructure roles',
    interests: [
      'Full Stack Engineering (React.js, Java Spring Boot, REST APIs, Oracle SQL)',
      'Cloud & DevOps Automation (Terraform, Azure DevOps, Kubernetes, Python)',
      'Release Engineering, CI/CD Pipelines & Production Support',
    ],
    locationPreference:
      'Based in Bangalore, Karnataka, India. Open to discussing on-site, hybrid, or remote opportunities.',
    responseExpectation:
      'Direct email via saurav23sahani@gmail.com or LinkedIn message.',
  },
};

export const PROJECTS: ProjectCase[] = [
  {
    id: 'payment-initiation-system',
    code: 'CASE 01',
    title: 'Payment Initiation System',
    contextType: 'APPRENTICESHIP TEAM PROJECT · STANDARD CHARTERED BANK',
    organization: 'Standard Chartered Bank · Team ANTLER (5 Members)',
    timeframe: 'Apprenticeship Program (July 2025 – July 2026)',
    role: 'Full Stack Contributor — Dashboard, Auth, FX Details, Profile & Notifications',
    outcomeSummary:
      'Ranked 1st out of 6 teams with a score of 92.50 delivering an S2B-inspired multi-role payment platform.',
    problem:
      'Build an S2B-inspired payment initiation platform supporting payment processing, FX details retrieval, account management, notifications, profile management, and Maker/Checker/Approver role-based access.',
    contribution: [
      'Contributed to Dashboard, Profile, and Notification modules, FX details retrieval, and authentication (login/logout).',
      'Handled REST API integration and UI-to-backend mapping across frontend and database layers.',
      'Engineered full-stack features across React.js, Java (Spring Boot), REST APIs, Postman, and Oracle SQL supporting transaction, payroll, approval, and user-management modules.',
      'Collaborated in a 5-member Agile team using task boards, iterations, and backlog tracking for incremental delivery.',
    ],
    tools: [
      'React.js',
      'Java (Spring Boot)',
      'REST APIs',
      'Postman',
      'Oracle SQL',
      'Agile Task Boards',
    ],
    constraints:
      'Coordinating UI, backend APIs, and Oracle SQL schemas across 5 contributors through multiple Agile iterations while enforcing Maker, Checker, and Approver role separation.',
    learning:
      'Strengthened end-to-end ownership of UI–API–database contracts and iterative Agile delivery under team evaluation.',
    diagramSrc: './diagrams/payment-architecture.svg',
    diagramAlt:
      'Architecture schematic of the Payment Initiation System showing Maker, Checker, and Approver roles connected to React.js UI, Spring Boot REST API, and Oracle SQL layers.',
    evidenceNote:
      'System architecture schematic illustrating Maker-Checker-Approver access and full-stack data flow.',
  },
  {
    id: 'k8s-haproxy-audit-toolkit',
    code: 'CASE 02',
    title: 'Kubernetes & HAProxy Audit Toolkit',
    contextType: 'ENTERPRISE APPRENTICESHIP INITIATIVE · DEVOPS SUPPORT',
    organization: 'Standard Chartered Bank GBS — CIB Infrastructure DevOps Team',
    timeframe: '6-Month Rotation (July 2025 – July 2026)',
    role: 'Apprentice — DevOps Support & Automation Builder',
    outcomeSummary:
      'Reduced audit cycle times from 2 hours to under 6 minutes (95% reduction) across 20+ Straight2Bank (S2B) applications.',
    problem:
      'During an enterprise HAProxy migration program, auditing deployments, ingresses, HAProxy configurations, and ConfigMaps across 20+ S2B applications in Dev and Test environments took 2 hours per manual cycle.',
    contribution: [
      'Engineered a Python-based automation toolkit covering deployments, ingresses, HAProxy, and ConfigMaps across 20+ S2B apps.',
      'Automated credential handling and security checks along with Dev/Test environment detection and selection.',
      'Automated per-case kubectl command execution and consolidated results into structured multi-sheet Excel reports.',
    ],
    tools: ['Python', 'Kubernetes (kubectl)', 'HAProxy', 'ConfigMaps', 'Ingresses', 'Excel Reporting'],
    constraints:
      'Required secure credential handling, accurate environment selection across Dev and Test clusters, and uniform inspection across 20+ applications during an active migration.',
    learning:
      'Replaced repetitive manual cluster verification with deterministic Python automation and audit-ready multi-sheet Excel reporting.',
    diagramSrc: './diagrams/k8s-audit-pipeline.svg',
    diagramAlt:
      'Pipeline diagram of the Python Kubernetes and HAProxy Audit Toolkit showing credential handling, kubectl execution across 20+ S2B apps, multi-sheet Excel reporting, and 95% cycle-time reduction.',
    evidenceNote:
      'Pipeline schematic illustrating automated Kubernetes and HAProxy audit execution and multi-sheet Excel reporting.',
  },
  {
    id: 'vmss-terraform-provisioning',
    code: 'CASE 03',
    title: 'Automated VMSS Provisioning Pipeline',
    contextType: 'ENTERPRISE APPRENTICESHIP INITIATIVE · INFRASTRUCTURE',
    organization: 'Standard Chartered Bank GBS — CIB Infrastructure DevOps Team',
    timeframe: '6-Month Rotation (July 2025 – July 2026)',
    role: 'Apprentice — DevOps Support',
    outcomeSummary:
      'Replaced manual Virtual Machine server creation across Dev, Staging, and Prod with Terraform and Azure DevOps pipelines to migrate S2B applications.',
    problem:
      'Manual VM server creation slowed environment readiness and S2B application migrations across Dev, Staging, and Production.',
    contribution: [
      'Automated Azure VM Scale Set (VMSS) provisioning across Dev, Staging, and Prod using Terraform and Azure DevOps pipelines.',
      'Resolved infrastructure blockers including faulty VM reference images, Azure policy blocks, subnet IP limits, and NFS/PV binding errors.',
      'Managed server readiness across Dev and Staging by provisioning instances, installing Java/JDK and Node.js runtimes, configuring SSL/HTTPS certificates, and validating connectivity.',
    ],
    tools: ['Terraform', 'Azure DevOps (ADO)', 'Azure VMSS', 'Linux', 'SSL/HTTPS', 'NFS / PV'],
    constraints:
      'Infrastructure migrations encountered faulty VM reference images, Azure policy blocks, subnet IP limits, and NFS/PersistentVolume binding errors across multiple environments.',
    learning:
      'Built practical experience debugging cloud policy, networking, and storage constraints in declarative Terraform pipelines alongside CI/CD release triage.',
    diagramSrc: './diagrams/vmss-terraform-flow.svg',
    diagramAlt:
      'Infrastructure flow diagram showing Terraform and Azure DevOps provisioning Dev, Staging, and Prod VMSS while resolving VM reference image, policy, subnet IP, and NFS/PV blockers.',
    evidenceNote:
      'Infrastructure flow schematic illustrating Terraform and Azure DevOps VMSS provisioning across environments.',
  },
  {
    id: 'archivane-android-workspace',
    code: 'CASE 04',
    title: 'Archivane — AI Document Scanner & PDF/Word Workspace',
    contextType: 'PERSONAL ANDROID & AI PROJECT (NOVEMBER 2026)',
    organization: 'Personal Engineering Project',
    timeframe: 'November 2026',
    role: 'Sole Creator — Kotlin, Jetpack Compose, CV Engines, PDF/OOXML & Gemini AI',
    outcomeSummary:
      'Built an offline-first dark-mode Android document scanner, 8-tool PDF utility suite, Word/PDF viewer, and Gemini AI Doc Chat workspace with zero broad storage permissions.',
    problem:
      'Mobile document workflows often split camera scanning, multi-format viewing (PDF/DOCX/DOC), real PDF encryption/signing, and AI document Q&A across separate apps or require broad storage permissions.',
    contribution: [
      'Architected a single-activity (MainActivity singleTask) Jetpack Compose Material 3 app with 5 primary tabs (Home, Viewer, Scan, Doc Tools, AI Doc Chat) and ACTION_VIEW / ACTION_SEND handlers for opening PDF, DOCX, and DOC files from WhatsApp, Bluetooth, Mail, or Files.',
      'Built real-time CameraX scanning (DocumentDetectionEngine, LiveQuadTracker, ScanCalibrationEngine) supporting Document mode (CLAHE + adaptive Canny + shadow trimming), Book spread splitting/dewarping, guided two-sided ID Card capture, and 4-corner homography warp with a circular magnifier loupe.',
      'Implemented pure ISO 32000-1 PDF 1.4 generation with RC4-128 password encryption, watermarks, page numbering, 8 interactive Doc Tools (Merge, AI Word, Image export, Compress, Dual-range Split, OCR, Protect, Sign & Fill), and a built-in PDF/OOXML/OLE Document Viewer.',
      'Integrated Firebase AI Logic (Gemini: gemini-3.5-flash-lite primary with gemini-3.8-flash fallback) for streaming AI Doc Chat, OCR extraction, and structured .docx conversion, backed by Room v5 migrations, DataStore preferences, and optional Google Sign-In + Firestore calibration sync.',
    ],
    tools: [
      'Kotlin',
      'Jetpack Compose (M3)',
      'CameraX & OpenCV/CV',
      'Room v5 & DataStore',
      'Firebase AI Logic (Gemini)',
      'Cloud Firestore',
      'ISO PDF 1.4 / OOXML',
      'MVVM StateFlow',
    ],
    constraints:
      'Compliant with Google Play scoped-storage policy (Photo Picker, SAF, MediaStore; no broad storage permissions), deterministic singleTask external-intent isolation, and low-latency offline-first rendering via 6-page LruCache.',
    learning:
      'Combined custom computer-vision geometry, binary PDF/OOXML manipulation, reactive MVVM state management, and guarded Gemini streaming into one cohesive offline-capable Android workspace.',
    diagramSrc: './diagrams/archivane-architecture.svg',
    diagramAlt:
      'Architecture schematic of Archivane showing CameraX and CV capture, offline PDF/OOXML engines with Room v5, and Firebase AI Logic Gemini integration.',
    evidenceNote:
      'System architecture schematic illustrating offline CameraX and PDF/OOXML engines with Gemini AI integration.',
  },
  {
    id: 'talking-fingers-isl',
    code: 'CASE 05',
    title: 'Talking Fingers — Sign Language Recognition App',
    contextType: 'ACADEMIC FINAL YEAR PROJECT · B.E. CSE',
    organization: 'Sri Venkateshwara College of Engineering, Bengaluru (B.E. CSE)',
    timeframe: 'Final Year Project (2021–2025 B.E. CSE)',
    role: 'Developer — CNN Modeling, Image Preprocessing & Android Studio Integration',
    outcomeSummary:
      'Built a real-time Android assistive application translating static and dynamic Indian Sign Language (ISL) gestures into multilingual text and speech using CNNs and TensorFlow Lite.',
    problem:
      'Sign language is essential for individuals with hearing and speech impairments, creating an everyday communication barrier with non-signers—particularly for Indian Sign Language (ISL) gestures under varying lighting.',
    contribution: [
      'Designed an Android Studio application to process both static hand poses and dynamic ISL gestures in real time.',
      'Applied skin color segmentation and Histogram of Oriented Gradients (HOG) feature extraction to improve gesture recognition robustness across varying lighting conditions.',
      'Optimized Convolutional Neural Network (CNN) models with TensorFlow Lite for efficient on-device mobile inference.',
      'Built an accessible interface supporting multilingual text and speech outputs grounded in Human-Computer Interaction (HCI) principles.',
    ],
    tools: [
      'Android Studio',
      'Convolutional Neural Networks (CNN)',
      'TensorFlow Lite',
      'HOG Feature Extraction',
      'Skin Color Segmentation',
      'HCI / Assistive Mobile UI',
    ],
    constraints:
      'Running real-time computer vision and CNN gesture classification within mobile device compute/latency limits while handling varying ambient lighting conditions.',
    learning:
      'Demonstrated how classical preprocessing (skin segmentation, HOG) paired with TensorFlow Lite CNN optimization enables practical on-device assistive HCI tools.',
    diagramSrc: './diagrams/talking-fingers-pipeline.svg',
    diagramAlt:
      'Pipeline schematic of Talking Fingers showing ISL static/dynamic gesture capture, skin color segmentation and HOG feature extraction, TensorFlow Lite CNN inference, and multilingual text/speech output.',
    evidenceNote:
      'Pipeline schematic illustrating skin color segmentation, HOG feature extraction, and TensorFlow Lite CNN inference.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'scb-s2b-cash',
    code: 'EXP 01',
    company: 'Standard Chartered Bank GBS Bengaluru',
    team: 'S2B Cash (DCDA — Chrysler Squad)',
    role: 'Apprentice — Full Stack Developer (6 months)',
    duration: 'Within 1-Year Apprenticeship: July 2025 – July 2026',
    highlights: [
      {
        label: 'Frontend (React.js)',
        detail:
          'Engineered React.js UI components for new features and existing modules, implemented mock API responses to sustain development during extended Dev environment downtime, and upgraded dependencies as part of UI uplift activities.',
      },
      {
        label: 'Backend (Java, Spring Boot)',
        detail:
          'Contributed to backend development for feature enhancements and integration support across application modules.',
      },
      {
        label: 'Database (Oracle SQL)',
        detail:
          'Managed data updates, including rule ID creation, modification of existing rule IDs, and mapping data across new and existing tables aligned with frontend and backend requirements.',
      },
      {
        label: 'Delivery & Operations',
        detail:
          'Managed end-to-end delivery lifecycle including development, pipeline setup, deployment to Dev, testing, UAT coordination, and deployment to the Test environment with validation; tracked tasks and releases using Azure DevOps (ADO).',
      },
    ],
  },
  {
    id: 'scb-cib-devops',
    code: 'EXP 02',
    company: 'Standard Chartered Bank GBS Bengaluru',
    team: 'CIB Infrastructure DevOps Team',
    role: 'Apprentice — DevOps Support (6 months)',
    duration: 'Within 1-Year Apprenticeship: July 2025 – July 2026',
    highlights: [
      {
        label: 'Kubernetes & HAProxy Audit Tool',
        detail:
          'Engineered a Python-based automation toolkit to audit deployments, ingresses, HAProxy, and ConfigMaps across 20+ S2B apps in Dev and Test during an enterprise HAProxy migration program, cutting cycle time from 2 hours to under 6 minutes (95% reduction).',
      },
      {
        label: 'Automated VMSS Provisioning',
        detail:
          'Automated VM Scale Set provisioning across Dev, Staging, and Prod using Terraform and Azure DevOps pipelines to replace manual VM server creation; resolved faulty VM reference images, Azure policy blocks, subnet IP limits, and NFS/PV binding errors.',
      },
      {
        label: 'Release & Production Support',
        detail:
          'Provided end-to-end DevOps release and production support on deployment days by actively monitoring CI/CD pipelines, triaging real-time failures, and partnering with application teams to resolve build and deployment blockers swiftly.',
      },
      {
        label: 'Server Readiness',
        detail:
          'Managed server readiness across Dev and Staging by provisioning instances, installing runtimes (Java/JDK, Node.js), configuring SSL/HTTPS certificates, and validating server connectivity.',
      },
    ],
  },
];

export const HANDS_ON_SKILLS: SkillGroup[] = [
  {
    category: 'Development',
    items: [
      'Java (Spring Boot)',
      'REST APIs',
      'API Integration',
      'Testing',
      'React.js',
      'JavaScript',
      'HTML',
      'CSS',
      'UI Enhancements',
      'Mock API Handling',
      'Python Scripting',
    ],
  },
  {
    category: 'Database Management',
    items: [
      'Oracle SQL',
      'Query Development',
      'Data Updates',
      'Rule ID Management',
      'Table Mapping',
      'Application Dev Support',
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      'Terraform',
      'Azure',
      'Kubernetes',
      'VMSS Provisioning',
      'Deployment',
      'Infrastructure Support',
      'Automation',
    ],
  },
  {
    category: 'Release, Config & Servers',
    items: [
      'End-to-End CI/CD',
      'Pipeline Setup',
      'Release Coordination',
      'Production Support',
      'Nginx',
      'Ansible',
      'YAML',
      'HAProxy Auditing',
      'SSL/HTTPS',
      'OS Patching / OS-OAT / Web-OAT',
    ],
  },
  {
    category: 'Tools & Collaboration',
    items: [
      'Git',
      'Azure DevOps (ADO)',
      'kubectl',
      'Postman',
      'GitHub Copilot',
      'Microsoft Copilot',
      'Generative AI',
      'MS Excel / Word / PowerPoint / Teams',
    ],
  },
];

export const CORE_FUNDAMENTALS: SkillGroup[] = [
  {
    category: 'Java & Software Dev',
    items: ['Core Java', 'Advanced Java', 'Spring Boot', 'OOP', 'Exception Handling', 'Code Reviews', 'Software Testing'],
  },
  {
    category: 'Python & DevOps',
    items: ['Python Automation', 'CI/CD', 'Azure', 'Terraform', 'GitHub Actions', 'Docker', 'Bash', 'PowerShell', 'Linux'],
  },
  {
    category: 'Database & Web',
    items: ['CRUD Operations', 'Joins & Subqueries', 'Normalization', 'DQL / DDL / DML / DCL', 'Responsive HTML/CSS', 'DOM & Events', 'React.js'],
  },
  {
    category: 'Professional Skills',
    items: [
      'Problem-Solving',
      'Analytical & Logical Reasoning',
      'Critical Thinking',
      'Attention to Detail',
      'Prioritization',
      'Cross-functional Collaboration',
      'Compliance',
    ],
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-phishing',
    title:
      'A Review on Phishing Threats and Data Security in Online Trading Systems using Artificial Intelligence Techniques',
    venue: 'IEEE — 2024 (ICAIT)',
    date: 'Jul 24, 2024',
    doiLabel: '10.1109/ICAIT61638.2024.10690690',
    doiUrl: 'https://doi.org/10.1109/ICAIT61638.2024.10690690',
  },
  {
    id: 'pub-isl',
    title:
      'A Review on Advances in Indian Sign Language Recognition: Techniques, Models, and Applications',
    venue: 'IJRASET',
    date: 'Nov 26, 2024',
    doiLabel: '10.22214/ijraset.2024.65539',
    doiUrl: 'https://doi.org/10.22214/ijraset.2024.65539',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'fix-a-thon-2026',
    title: 'Fix-a-thon 2026',
    organizer: 'CIB & WRB · Standard Chartered Bank GBS',
    detail:
      'Worked on a use case involving application deployment to the Dev Factory (DF 2.0) environment, gaining practical exposure to deployment workflows, environment configuration, troubleshooting, and DevOps practices.',
  },
  {
    id: 'fpl-2026',
    title: 'Funfinity Premier League (FPL) 2026',
    organizer: 'CIB Platforms · Standard Chartered Bank GBS',
    detail:
      'Participated in an 8-team cricket tournament organized by CIB Platforms, promoting team engagement and cross-team collaboration.',
  },
];
