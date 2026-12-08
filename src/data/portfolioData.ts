export type WorkCategory =
  | 'Full-Stack & Software'
  | 'AI & ML'
  | 'Hackathons & Innovation'
  | 'Research & Analytics';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'video' | 'external';
}

export interface PortfolioWork {
  id: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
  summary: string;
  description: string;
  statusLabel: string;
  statusTone: 'completed' | 'concept' | 'pending';
  dateOrContext?: string;
  technologies: string[];
  highlights: string[];
  datasetOrScope?: string;
  findings?: string[];
  links?: ProjectLink[];
  note?: string;
  featured?: boolean;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  cgpa: string;
  timeline: string;
  focus: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CourseraCourse {
  id: number;
  title: string;
  organization: string;
  domain: string;
  completionDate: string;
}

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  category: 'Coursera' | 'Hackathon' | 'Competition' | 'Academic';
  issueDate: string;
  credentialStatus: string;
  credentialUrl?: string;
  attachmentStatus: string;
}

export const PROFILE = {
  name: 'Hiral Parmar',
  githubHandle: 'hiral-parmar2995',
  headline: 'Software Developer | Full-Stack Developer | AI/ML Enthusiast',
  tagline:
    'Building practical solutions through software development, data, and artificial intelligence.',
  location: 'Ahmedabad, Gujarat, India',
  availability: 'Open to On-Site (In-Office), Hybrid & Remote (9:30 AM – 5:30 PM IST)',
  workModeShort: 'On-Site · Hybrid · Remote',
  email: 'hiralparmar2995@gmail.com',
  github: 'https://github.com/hiral-parmar2995/',
  linkedin: 'https://www.linkedin.com/in/hiral-parmar-1582453a2/',
  openRoles: [
    'Software Engineering',
    'Full-Stack Development',
    'Backend Development',
    'MERN Stack Development',
    'Python Development',
    'AI/ML Development',
  ],
  aboutParagraphs: [
    'I am an MSc Information Technology student at L.J. University, Ahmedabad, and a software engineer in the making focused on full-stack development, problem-solving, and building meaningful technology.',
    'My work spans web and mobile application development, backend systems, REST APIs, databases, computer vision, deep learning, natural language processing, and statistical analytics across JavaScript, TypeScript, React.js, React Native, Angular, Node.js, Express.js, MongoDB, Python, Java, C#, ASP.NET MVC, and SQL databases.',
    'Alongside academic and practical engineering projects, I explore AI/ML applications in deepfake detection, cybersecurity threat classification, and legal document summarization, and participate in hackathons focused on AI career tooling, agentic AI safety, and cricket analytics.',
  ],
};

export const EDUCATION: EducationEntry[] = [
  {
    degree: 'Master of Science in Information Technology (MSc IT)',
    institution: 'L.J. University',
    location: 'Ahmedabad, Gujarat',
    cgpa: '8.15',
    timeline: 'Expected Graduation: 2027',
    focus: 'Software Engineering, Full-Stack Systems, AI/ML & Cloud Computing',
  },
  {
    degree: 'Bachelor of Science in Information Technology (BSc IT)',
    institution: 'L.J. University',
    location: 'Ahmedabad, Gujarat',
    cgpa: '7.70',
    timeline: 'Completed',
    focus: 'Core Computer Science, Databases, Web & Application Development',
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'proofpath',
    title: 'ProofPath — AI-Powered Career Development Platform',
    category: 'Hackathons & Innovation',
    categoryLabel: 'UnsaidTalks AI Career Development Hackathon 2026 · Public Repo',
    summary:
      'AI-powered career development platform that helps students discover career paths, assess skills, identify skill gaps, generate personalized learning roadmaps, explore practical projects, and track progress.',
    description:
      'Developed during the UnsaidTalks AI Career Development Hackathon 2026 to answer three key questions: "Where do I stand?", "What skills do I need?", and "What should I do next?" Combines full-stack web architecture with project-based skill proof evaluation, curated learning resources, and interview/internship preparation.',
    statusLabel: 'Hackathon Prototype Built',
    statusTone: 'completed',
    dateOrContext: '29 November 2026',
    featured: true,
    technologies: [
      'React.js',
      'Vite',
      'JavaScript',
      'CSS',
      'Node.js',
      'Express.js',
      'REST APIs',
      'MongoDB',
      'MongoDB Atlas',
      'Mongoose',
      'Zod',
      'Git',
      'GitHub',
      'Postman',
      'Gemini / Anthropic / Local AI Experiments',
    ],
    highlights: [
      'Skill assessment and grading workflow answering "Where do I stand?"',
      'Personalized career roadmaps and skill gap identification',
      'Project-based skill proof evaluation and learning progress tracking',
      'Curated YouTube and reading resources with internship & interview prep',
      'Backend REST API architecture with Mongoose schemas and Zod validation',
    ],
    links: [
      {
        label: 'GitHub Repository (ProofPath)',
        url: 'https://github.com/hiral-parmar2995/ProofPath',
        type: 'github',
      },
      {
        label: 'Video Demonstration',
        url: 'https://youtu.be/gBEg6aUUrcA',
        type: 'video',
      },
    ],
  },
  {
    id: 'ecommerce-store',
    title: 'Full-Stack E-Commerce Store (E-Commerce_Store)',
    category: 'Full-Stack & Software',
    categoryLabel: 'Full-Stack Development | MERN Stack · Public Repo',
    summary:
      'Full-stack e-commerce store with user authentication, product catalog, shopping cart, and checkout functionality built with React, Node.js, and MongoDB.',
    description:
      'End-to-end full-stack shopping web application implementing user authentication, structured product catalog browsing, interactive shopping cart state, and checkout workflows backed by Node.js and MongoDB under the MIT License.',
    statusLabel: 'Public GitHub Repo',
    statusTone: 'completed',
    featured: true,
    technologies: [
      'JavaScript',
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Authentication',
      'REST APIs',
    ],
    highlights: [
      'User authentication and protected account workflows',
      'Dynamic product catalog with browsing and item details',
      'Shopping cart management and checkout flow',
      'MongoDB persistence and Node.js backend integration',
    ],
    links: [
      {
        label: 'GitHub Repository (E-Commerce_Store)',
        url: 'https://github.com/hiral-parmar2995/E-Commerce_Store',
        type: 'github',
      },
    ],
  },
  {
    id: 'bill-splitter-api',
    title: 'Smart Expense Splitter / Expense-splitter-API',
    category: 'Full-Stack & Software',
    categoryLabel: 'Full-Stack Development | MERN Stack · Public Repo',
    summary:
      'RESTful Expense Splitter API built using Node.js, Express.js, and MongoDB to manage group expenses, track balances, and simplify expense sharing.',
    description:
      'MERN-based expense management application and RESTful API designed to simplify sharing expenses among individuals and groups. Focuses on managing group balances, organizing backend services, MongoDB operations, API testing, and exploring Redis caching and Swagger documentation.',
    statusLabel: 'Public GitHub Repo',
    statusTone: 'completed',
    featured: true,
    technologies: [
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'React.js',
      'REST APIs',
      'Redis (exploration)',
      'Swagger (exploration)',
    ],
    highlights: [
      'RESTful API architecture for group expenses and balance tracking',
      'MongoDB database integration for shared expense records',
      'Frontend and backend request/response integration',
      'API testing, Swagger documentation, and Redis caching exploration',
    ],
    links: [
      {
        label: 'GitHub Repository (Expense-splitter-API)',
        url: 'https://github.com/hiral-parmar2995/Expense-splitter-API',
        type: 'github',
      },
    ],
  },
  {
    id: 'auraflix-music-app',
    title: 'Auraflix Music App — Mobile Streaming Application',
    category: 'Full-Stack & Software',
    categoryLabel: 'Mobile Development | React Native & Expo · Public Repo',
    summary:
      'Modern music streaming mobile application built with React Native, Expo, and TypeScript.',
    description:
      'Cross-platform mobile music streaming interface engineered with React Native, Expo, and TypeScript, exploring responsive mobile navigation, audio playback UI patterns, and structured component architecture.',
    statusLabel: 'Public GitHub Repo',
    statusTone: 'completed',
    technologies: ['TypeScript', 'React Native', 'Expo', 'Mobile UI Architecture'],
    highlights: [
      'Cross-platform mobile interface powered by React Native and Expo',
      'Strongly typed application state and components in TypeScript',
      'Music discovery, playlist browsing, and playback screen structure',
    ],
    links: [
      {
        label: 'GitHub Repository (Auraflix-Music-App)',
        url: 'https://github.com/hiral-parmar2995/Auraflix-Music-App',
        type: 'github',
      },
    ],
  },
  {
    id: 'deepfake-shield',
    title: 'Deepfake Shield — AI-Based Deepfake Detection',
    category: 'AI & ML',
    categoryLabel: 'AI | Machine Learning | Computer Vision · Public Repo',
    summary:
      'Deepfake detection system using deep learning and computer vision to identify manipulated facial images and videos, built with Python and Streamlit on the 140k Real-Fake dataset.',
    description:
      'Computer vision and deep-learning project classifying facial images and media into Real and Fake categories. Built with Python, PyTorch, OpenCV, and a Streamlit interface for interactive prediction testing and model interpretability exploration via Grad-CAM.',
    statusLabel: 'Public GitHub Repo',
    statusTone: 'completed',
    featured: true,
    datasetOrScope: 'Kaggle 140k Real and Fake Faces dataset (~140,000 images)',
    technologies: [
      'Python',
      'PyTorch',
      'OpenCV',
      'Streamlit',
      'Deep Learning',
      'CNN Image Classification',
      'Grad-CAM (exploration)',
    ],
    highlights: [
      'Facial image loading, preprocessing, and normalization pipeline',
      'CNN-based Real vs. Fake image classification experimentation',
      'Interactive prediction and visualization via Streamlit UI',
      'Model interpretability exploration using Grad-CAM heatmaps',
    ],
    links: [
      {
        label: 'GitHub Repository (Deepfake-detection-)',
        url: 'https://github.com/hiral-parmar2995/Deepfake-detection-',
        type: 'github',
      },
    ],
  },
  {
    id: 'cybersecurity-threat-detection',
    title: 'AI-Based Cybersecurity Threat Detection System',
    category: 'AI & ML',
    categoryLabel: 'AI | Machine Learning | Cybersecurity · Public Repo',
    summary:
      'Machine Learning-based threat detection system using Python to identify suspicious network traffic patterns and classify potential security threats.',
    description:
      'Python-based machine learning system focused on detecting potentially malicious network activity from traffic features on the CICIDS2017 dataset. Covers dataset preprocessing, multi-model experimentation, comparative evaluation, and Python prediction scripts.',
    statusLabel: 'Public GitHub Repo',
    statusTone: 'completed',
    featured: true,
    datasetOrScope: 'CICIDS2017 network traffic dataset',
    technologies: [
      'Python',
      'Machine Learning',
      'Pandas',
      'Jupyter Notebook',
      'CICIDS2017',
      'Data Preprocessing',
      'Model Comparison',
    ],
    highlights: [
      'Network traffic loading, cleaning, and feature preparation (AI-Threat_Ditection.ipynb)',
      'Multi-model training and comparative benchmarking logged in model_comparison.csv',
      'Python prediction interfaces via fraud_detection_app.py and app.py',
    ],
    links: [
      {
        label: 'GitHub Repository (AI-Threat-Detection-System)',
        url: 'https://github.com/hiral-parmar2995/AI-Threat-Detection-System',
        type: 'github',
      },
    ],
  },
  {
    id: 'superr-selector-cricket',
    title: 'Most Reliable Players Under Pressure (Rajasthan Royals Analytics)',
    category: 'Hackathons & Innovation',
    categoryLabel: 'SupeRR Selector — Season 2, Round 1 · Public Repo',
    summary:
      'Analyzed 867 T20/T20I matches and 200,961 deliveries (2022–2026) using Python, gradient-boosted pressure models, Empirical-Bayes shrinkage, and sensitivity analysis.',
    description:
      'Competition analytical assignment for SupeRR Selector Season 2, Round 1 evaluating player reliability under high-pressure match situations rather than relying solely on raw averages or totals, published with an interactive HTML report.',
    statusLabel: 'Competition Analysis (Public Repo)',
    statusTone: 'completed',
    dateOrContext: 'SupeRR Selector Season 2, Round 1',
    datasetOrScope: '867 T20/T20I matches · 200,961 deliveries (2022–2026)',
    technologies: [
      'Python',
      'HTML Report',
      'Google Colab',
      'Gradient-Boosted Pressure Models',
      'Empirical-Bayes Shrinkage',
      'Bootstrap Resampling',
      '13-Variant Sensitivity Analysis',
    ],
    highlights: [
      'Context-matched performance expectations across match pressure states',
      'Split-half rank correlation testing highlighting statistical ranking uncertainty',
      'Evaluated both batter and bowler reliability distributions across 13 model variants',
    ],
    findings: [
      'Split-half rank correlations: 0.14 (batters) and 0.11 (bowlers), demonstrating high uncertainty in single-metric pressure rankings.',
      'Sample batters appearing in reported rankings: Phil Salt, Yashasvi Jaiswal, Tilak Varma.',
      'Sample bowlers appearing in reported rankings: Josh Hazlewood, Rashid Khan, Mujeeb Ur Rahman.',
    ],
    links: [
      {
        label: 'GitHub Repository (Rajasthan-Royals-Pressure-Analysis)',
        url: 'https://github.com/hiral-parmar2995/Rajasthan-Royals-Pressure-Analysis',
        type: 'github',
      },
    ],
    note: 'Competition-based analytical assignment for SupeRR Selector Season 2, Round 1. Round 1 participation certificate eligible if issued.',
  },
  {
    id: 'jira-inspired-pm',
    title: 'Jira Clone — Project Management Application (Jira_clone)',
    category: 'Full-Stack & Software',
    categoryLabel: 'Software Development | MEAN Stack · Private Repo',
    summary:
      'A Jira-inspired project management tool built with the MEAN stack (MongoDB, Express.js, Angular, Node.js) under the MIT License.',
    description:
      'Full-stack project and task management application inspired by Jira, built using the MEAN stack (MongoDB, Express.js, Angular, Node.js) to explore issue tracking, structured team workflows, and task organization.',
    statusLabel: 'Private GitHub Repo (MEAN Stack)',
    statusTone: 'completed',
    technologies: ['MongoDB', 'Express.js', 'Angular', 'Node.js', 'MEAN Stack', 'MIT License'],
    highlights: [
      'Angular frontend interface for task boards and workflow organization',
      'Express.js & Node.js backend API handling project and issue operations',
      'MongoDB data persistence for tasks and project states',
    ],
    note: 'Hosted in private GitHub repository Jira_clone (MIT License).',
  },
  {
    id: 'ledgerline-kill-switch',
    title: 'LedgerLine / Kill Switch — AP Invoice Agent Safety Gateway',
    category: 'Hackathons & Innovation',
    categoryLabel: 'SEED Hackathon 2026 — The Age of Autonomy · Team Neural Nexus',
    summary:
      'Hackathon concept exploring an accounts payable (AP) invoice agent safety gateway with oversight controls around autonomous financial AI workflows.',
    description:
      'Concept developed as part of Team Neural Nexus during SEED Hackathon 2026 (The Age of Autonomy). Explored placing a control and monitoring safety layer around autonomous AI agents operating on accounts payable invoice workflows (private repo LedgerLine).',
    statusLabel: 'Hackathon Concept / Idea (Not a deployed product)',
    statusTone: 'concept',
    dateOrContext: 'Prototype 25 Nov – 2 Dec · Mentoring 3–7 Dec · Finale 9 Dec 2026',
    technologies: [
      'Agentic AI',
      'AI Agent Safety',
      'Automation Oversight',
      'Workflow Control',
      'AP Invoice Automation Concepts',
    ],
    highlights: [
      'Proposed safety gateway acting as a control layer for autonomous invoice agents',
      'Explored safeguards to help prevent unintended financial or operational actions',
      'Collaborated within Team Neural Nexus during mentoring and prototype sprints',
    ],
    note: 'Explicitly categorized as a Hackathon Concept / Idea (private repo LedgerLine) rather than a deployed software product.',
  },
  {
    id: 'legal-doc-summarization',
    title: 'Legal Document Summarization using NLP',
    category: 'AI & ML',
    categoryLabel: 'AI | Natural Language Processing',
    summary:
      'Python NLP pipeline for cleaning, preprocessing, and generating concise summaries of lengthy legal documents to streamline review.',
    description:
      'Explored natural language processing techniques in Python to clean and preprocess complex legal text, extract key clauses and salient details, and generate concise summaries.',
    statusLabel: 'Completed Project',
    statusTone: 'completed',
    technologies: [
      'Python',
      'Natural Language Processing',
      'Text Preprocessing',
      'Information Extraction',
      'NLP Summarization',
    ],
    highlights: [
      'Legal document parsing, text cleaning, and normalization',
      'Identification of relevant domain statements and structure',
      'Automated generation of concise, readable document summaries',
    ],
  },
  {
    id: 'online-vegetable-store',
    title: 'Online Vegetable Store',
    category: 'Full-Stack & Software',
    categoryLabel: 'Web Development | Python Development',
    summary:
      'Digital vegetable storefront built with Python and Django focusing on product presentation and database-driven e-commerce workflows.',
    description:
      'Web application developed using Python and Django to present fresh produce through a digital store interface and explore structured database-driven shopping flows.',
    statusLabel: 'Completed Project',
    statusTone: 'completed',
    technologies: ['Python', 'Django', 'SQLite / SQL', 'HTML5', 'CSS3'],
    highlights: [
      'Django MVC/MVT application structure and routing',
      'Product catalog presentation and database-backed views',
      'Online shopping flow exploration',
    ],
  },
  {
    id: 'online-footwear-ecommerce',
    title: 'Online Footwear E-Commerce Website',
    category: 'Full-Stack & Software',
    categoryLabel: 'Software Development | .NET | E-Commerce',
    summary:
      'Server-side e-commerce web application built with C#, ASP.NET MVC, and SQL Server for relational catalog and order workflows.',
    description:
      'Online footwear shopping application engineered with C# and ASP.NET MVC backed by Microsoft SQL Server for structured relational data persistence.',
    statusLabel: 'Completed Project',
    statusTone: 'completed',
    technologies: ['C#', 'ASP.NET MVC', 'SQL Server', 'HTML5', 'CSS3'],
    highlights: [
      'Server-side MVC controllers, models, and Razor views',
      'SQL Server relational schema integration',
      'E-commerce product browsing and application architecture',
    ],
  },
  {
    id: 'online-webseries-platform',
    title: 'Online Webseries Platform',
    category: 'Full-Stack & Software',
    categoryLabel: 'Web Development',
    summary:
      'Content-focused web application exploring frontend interface structure and digital media series organization.',
    description:
      'Web-based entertainment interface focused on organizing and presenting web series content cleanly for end users.',
    statusLabel: 'Repo details pending',
    statusTone: 'pending',
    technologies: ['Web Application Development', 'Frontend Interface', 'Media Organization'],
    highlights: [
      'Content-centric layout and browsing hierarchy',
      'Frontend structure and user-facing media presentation',
    ],
    note: 'Exact repository technology stack and implemented features pending verification from original source.',
  },
  {
    id: 'threat-detection-research',
    title: 'AI-Based Threat Detection Research',
    category: 'Research & Analytics',
    categoryLabel: 'Research | AI & Cybersecurity',
    summary:
      'Applied machine learning study on network traffic classification, feature preprocessing, model comparison, and evaluation on CICIDS2017.',
    description:
      'Research track connected to the AI-Based Cybersecurity Threat Detection System, investigating feature engineering, imbalance handling, and classifier trade-offs across CICIDS2017 traffic flows.',
    statusLabel: 'Applied Research',
    statusTone: 'completed',
    datasetOrScope: 'CICIDS2017 Network Intrusion Dataset',
    technologies: [
      'Machine Learning',
      'Network Traffic Classification',
      'Feature Preprocessing',
      'Model Benchmarking',
      'Performance Evaluation',
    ],
    highlights: [
      'Systematic comparison of candidate threat classification models',
      'Traffic feature preprocessing and anomaly pattern analysis',
      'Paired with executable Python prediction scripts in GitHub repository',
    ],
    links: [
      {
        label: 'GitHub Repository (AI-Threat-Detection-System)',
        url: 'https://github.com/hiral-parmar2995/AI-Threat-Detection-System',
        type: 'github',
      },
    ],
  },
  {
    id: 'cricket-pressure-analytics',
    title: 'Cricket Performance and Pressure Analytics',
    category: 'Research & Analytics',
    categoryLabel: 'Sports Analytics | Statistical Evaluation',
    summary:
      'Statistical evaluation of T20 player reliability under pressure, uncertainty quantification, and ranking sensitivity from SupeRR Selector Season 2, Round 1.',
    description:
      'Analytical study examining how win-probability pressure context, Empirical-Bayes shrinkage, and bootstrap resampling affect T20/T20I player reliability rankings.',
    statusLabel: 'Competition Research',
    statusTone: 'completed',
    datasetOrScope: '867 T20/T20I Matches · 200,961 Deliveries (2022–2026)',
    technologies: [
      'Statistical Modeling',
      'Empirical-Bayes Shrinkage',
      'Bootstrap Resampling',
      'Sensitivity Analysis',
      'Google Colab',
    ],
    highlights: [
      'Demonstrated split-half correlation limits (0.14 batters / 0.11 bowlers)',
      'Tested ranking stability across 13 distinct sensitivity variants',
      'Evaluated reliability beyond standard batting and bowling averages',
    ],
    links: [
      {
        label: 'GitHub Repository (Rajasthan-Royals-Pressure-Analysis)',
        url: 'https://github.com/hiral-parmar2995/Rajasthan-Royals-Pressure-Analysis',
        type: 'github',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['JavaScript', 'Python', 'Java', 'C#', 'C++', 'SQL', 'TypeScript'],
  },
  {
    category: 'Frontend & Mobile Development',
    items: ['React.js', 'React Native', 'Expo', 'Angular', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Backend Development',
    items: [
      'Node.js',
      'Express.js',
      'Django',
      'Spring Boot (learning / exploration)',
      'ASP.NET MVC',
      'REST API Development',
    ],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MySQL', 'SQLite', 'SQL Server', 'Redis'],
  },
  {
    category: 'AI & Machine Learning',
    items: [
      'PyTorch',
      'OpenCV',
      'Deep Learning',
      'Computer Vision',
      'CNN Image Classification',
      'NLP',
      'Model Evaluation',
      'Data Preprocessing',
      'Grad-CAM',
    ],
  },
  {
    category: 'Development Tools',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Swagger',
      'VS Code',
      'Jupyter Notebook',
      'Streamlit',
      'Google Colab',
    ],
  },
  {
    category: 'Cloud & DevOps Learning',
    items: [
      'AWS',
      'Docker',
      'CI/CD',
      'Kubernetes',
      'AWS Glue',
      'AWS Lambda',
      'Kafka',
    ],
  },
];

export const COURSERA_COURSES: CourseraCourse[] = [
  {
    id: 1,
    title: 'Gen AI for Software Development: Code Generation for Python',
    organization: 'Lok Jagruti University (Coursera)',
    domain: 'Artificial Intelligence & Generative AI',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 2,
    title: 'Generative AI Essentials: From Fundamentals to Real-World Applications',
    organization: 'IBM',
    domain: 'Artificial Intelligence & Generative AI',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 3,
    title: 'IBM Data Analytics Foundations: Turn Data into Insights',
    organization: 'IBM',
    domain: 'Data Analytics & Programming',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 4,
    title: 'R Programming',
    organization: 'Johns Hopkins University',
    domain: 'Data Analytics & Programming',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 5,
    title: 'Build a CI/CD Pipeline with Docker: From Code to Deployment',
    organization: 'Lok Jagruti University (Coursera)',
    domain: 'Cloud, DevOps & Infrastructure',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 6,
    title: 'Kubernetes in AWS: Create Cluster in EKS in Your Own VPC',
    organization: 'Lok Jagruti University (Coursera)',
    domain: 'Cloud, DevOps & Infrastructure',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 7,
    title: 'AWS Data Automation: Glue & Lambda Integration',
    organization: 'Lok Jagruti University (Coursera)',
    domain: 'Cloud, DevOps & Infrastructure',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 8,
    title: 'Optimize Kafka for Speed & Availability',
    organization: 'Lok Jagruti University (Coursera)',
    domain: 'Cloud, DevOps & Infrastructure',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 9,
    title: 'Foundations of Cybersecurity',
    organization: 'Google',
    domain: 'Cybersecurity',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 10,
    title: 'Enterprise and Infrastructure Security',
    organization: 'New York University',
    domain: 'Cybersecurity',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 11,
    title: 'Introduction to Cybersecurity Essentials',
    organization: 'IBM',
    domain: 'Cybersecurity',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 12,
    title: 'Introduction to Object-Oriented Programming with Java',
    organization: 'LearnQuest',
    domain: 'Software Development & Programming',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 13,
    title: 'Introduction to Java',
    organization: 'LearnQuest',
    domain: 'Software Development & Programming',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 14,
    title: 'C++ For C Programmers, Part A',
    organization: 'University of California, Santa Cruz',
    domain: 'Software Development & Programming',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 15,
    title: 'Build a Full Website using WordPress',
    organization: 'Coursera',
    domain: 'Web Development',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 16,
    title: 'Building a Dynamic Web App using PHP & MySQL',
    organization: 'Coursera Guided Project',
    domain: 'Web Development',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 17,
    title: 'Learn PHP Database Connectivity',
    organization: 'Coursera Guided Project',
    domain: 'Web Development',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 18,
    title: 'Learn Object-Oriented Programming with PHP',
    organization: 'Coursera',
    domain: 'Web Development',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 19,
    title: 'Web and Mobile Testing with Selenium',
    organization: 'University of Minnesota',
    domain: 'Software Testing',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 20,
    title: 'Build Your First Android App (Project-Centered Course)',
    organization: 'CentraleSupélec',
    domain: 'Mobile Development',
    completionDate: 'Nov 2026 (100% Complete)',
  },
  {
    id: 21,
    title: 'Blockchain Basics',
    organization: 'University at Buffalo',
    domain: 'Blockchain',
    completionDate: 'Nov 2026 (100% Complete)',
  },
];

export const CERTIFICATE_RECORDS: CertificateRecord[] = [
  ...COURSERA_COURSES.map((course) => ({
    id: `coursera-${course.id}`,
    title: course.title,
    issuer: course.organization,
    category: 'Coursera' as const,
    issueDate: course.completionDate,
    credentialStatus: 'Credential URL slot ready',
    attachmentStatus: 'PDF / Image slot pending upload',
  })),
  {
    id: 'cert-unsaidtalks',
    title: 'UnsaidTalks AI Career Development Hackathon 2026 — Participation',
    issuer: 'UnsaidTalks',
    category: 'Hackathon',
    issueDate: '29 Nov 2026 (If issued)',
    credentialStatus: 'Participation verification slot',
    attachmentStatus: 'PDF / Image slot pending upload',
  },
  {
    id: 'cert-seed',
    title: 'SEED Hackathon 2026 (The Age of Autonomy) — Team Neural Nexus',
    issuer: 'SEED Hackathon',
    category: 'Hackathon',
    issueDate: 'Dec 2026 (If issued)',
    credentialStatus: 'Participation verification slot',
    attachmentStatus: 'PDF / Image slot pending upload',
  },
  {
    id: 'cert-superr',
    title: 'SupeRR Selector Season 2, Round 1 — Participation',
    issuer: 'SupeRR Selector',
    category: 'Competition',
    issueDate: 'Round 1 Eligible (If issued)',
    credentialStatus: 'Participation verification slot',
    attachmentStatus: 'PDF / Image slot pending upload',
  },
  {
    id: 'cert-bsc-it',
    title: 'Bachelor of Science in Information Technology (BSc IT) — CGPA 7.70',
    issuer: 'L.J. University, Ahmedabad',
    category: 'Academic',
    issueDate: 'Completed',
    credentialStatus: 'Academic transcript / degree record',
    attachmentStatus: 'PDF / Image slot pending upload',
  },
  {
    id: 'cert-msc-it',
    title: 'Master of Science in Information Technology (MSc IT) — In Progress (CGPA 8.15)',
    issuer: 'L.J. University, Ahmedabad',
    category: 'Academic',
    issueDate: 'Expected 2027',
    credentialStatus: 'Current academic enrollment record',
    attachmentStatus: 'Transcript slot pending upload',
  },
];
