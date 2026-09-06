import { Experience, Project, SkillCategory, Education, Achievement, Publication, Hobby } from "@/types";

export const experiences: Experience[] = [
  {
    company: 'Skeps Pvt. Ltd.',
    role: 'Software Development Engineer-1 (Backend)',
    duration: 'May 2026 - Current',
    description: [
      'Fintech & Lender Integrations: Architected and scaled core integration pipelines for tier-1 lending partners (GoodLeap, GreenSky), supporting real-time decisioning workflows and multi-lender schema normalization.',
      'System Efficiency & Reliability: Engineered resilient retry/fallback mechanisms and streamlined payload processing for lender APIs, resolving critical integration bottlenecks and boosting transaction throughput by 35%.',
      'Distributed Systems: Engineered an event-driven message queue pipeline to ingest asynchronous lender webhooks and credit updates, decoupling high-latency external callbacks from core checkout services.',
      'Performance & Optimization: Optimized notification workflows by building an asynchronous RabbitMQ pipeline for OTP and multi-channel alerts, eliminating synchronous blocking calls and reducing delivery latency by 70%.'
    ],
    logo: '',
    color: '#E23744', 

 backgroundImage:
    'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2070&auto=format&fit=crop'

  },
  {
    company: 'Nomia Pvt. Ltd.',
    role: 'SDE-I (Backend)',
    duration: 'July 2025 – Nov 2025',
    description: [
      'Microservices: Engineered scalable FastAPI and Node.js microservices with vector-based semantic search and asynchronous embedding pipelines for high-throughput workloads.',
      'Backend Development: Built request/response contracts, repository layers, service abstractions, DTO mappers, and error-handling modules using Python and TypeScript.',
      'Performance Optimization: Optimized embedding pipelines and vector validation workflows, improving product-matching efficiency and increasing user engagement by 60%.',
      'Tech Stack: Designed APIs and backend architecture using FastAPI, NestJS, Express.js, PostgreSQL, TypeScript, and Azure-based CI/CD pipelines.'
    ],
    logo: '',
    color: '#E23744', 

 backgroundImage:
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop'

  },
  {
    company: 'TechPyro Pvt. Ltd.',
    role: 'Software Development Engineer-1',
    duration: 'May 2024 – May 2025',
    description: [
      'Backend Development: Developed RESTful APIs using Node.js and Python, improving response times by 20% through query optimization and asynchronous processing.',
      'Cloud Infrastructure: Built Docker-based CI/CD pipelines that reduced deployment time by 30%, while managing scalable infrastructure across AWS, Azure, and GCP.',
      'Agile Delivery: Contributed across 10+ Agile sprint cycles, delivering new features, performance improvements, and continuous product enhancements.',
      'Technologies: Node.js, Express.js, Python, PostgreSQL, MySQL, AWS, REST APIs, JavaScript, and React.js.'
    ],
    logo: '',
    color: '#0F52BA', 
    backgroundImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop'
  },
  // {
  //   company: 'TechPyro Pvt. Ltd.',
  //   role: 'Software Development Engineer Intern',
  //   duration: 'May 2023 – July 2023',
  //   description: [
  //     'Enhanced frontend of company\'s website using ReactJS, improving visual appeal and user experience.',
  //     'Participated in 3+ Agile sprint cycles, contributing to iterative feature delivery, performance optimizations, and continuous product improvements.'
  //   ],
  //   logo: '',
  //   color: '#8B5CF6',
  //   backgroundImage: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2070&auto=format&fit=crop'
  // },
  
];

export const projects: Project[] = [
  {
    title: 'Developers Hub Application',
    tech: ['ExpressJS', 'WebSockets', 'MongoDB', 'ReactJS', 'JWT', 'Socket.io'],
    description: 'A MERN stack application for developers with features implemented: user authentication, profile viewing, posting and chatting.',
    details: [
      'Developed a full-stack MERN application for developers featuring secure user authentication, profile management, real-time posting, and chat functionality.',
      'Implemented JWT-based authentication and role-aware authorization, enabling secure access control for 1,000+ users and safeguarding sensitive user data across services.',
      'Implemented secure authentication using JWT and bcrypt, managing session state via HTTP cookies.',
      'Ensured fine-grained access control across application modules, strengthening platform security and improving access management reliability.'
    ],
    link: 'https://github.com/Aayushgupta24/Developers-hub',
    color: '#F59E0B' 
  },
  {
    title: 'Banking System Application',
    tech: ['Java', 'REST APIs', 'MySQL', 'Maven'],
    description: 'A secure, scalable Banking system designed for high availability and data consistency.',
    details: [
      'Developed a Java-based banking system simulating core banking operations such as account creation, balance inquiry, and fund transactions.',
      'Implemented concurrent request handling for banking operations such as account access, CRUD transactions, and file processing to improve system responsiveness under load.',
      'Ensured secure transaction processing by validating account details before execution, reducing invalid operations and improving system reliability.'
    ],
    link: 'https://github.com/Aayushgupta24/Banking-System-Application',
    color: '#10B981' 
  }
];

export const skills: Record<string, string[]> = {
  "Languages & Frameworks": [
    "Next.js", "Python", "Java", "C/C++", "JavaScript", 
    "Node.js", "ReactJS", "ExpressJS", "TypeScript"
  ],
  "Backend & Systems": [
    "REST", "Microservices", "System Design",
    "Async Processing", "WebSockets"
  ],
  "Databases & Streaming": [
    "PostgreSQL", "MongoDB", "MySQL", "Redis", "Kafka"
  ],
  "AI & ML": [
    "LLM Integration", "RAG (Retrieval-Augmented Generation)", 
    "Vector Embeddings", "Vector Stores", "Prompt Engineering"
  ],
  "Infrastructure & Tools": [
    "Docker", "Linux", "Git",  "VS Code",
    "Logging & Monitoring", "Observability", "Cursor IDE"
  ]
};

export const education: Education = {
  institution: "National Institute of Technology Jamshedpur",
  degree: "B.Tech (Bachelor of Technology)",
  duration: "Dec 2020 – May 2024",
  gpa: "Overall CGPA: 7.7",
  courses: [
    "Computer Programming (C++ & OOP)",
    "Advanced Algorithms",
    "Object Oriented Programming",
    "Networking",
    "Probability & Random Processes",
    "Linear Algebra",
    "Data Structures and Algorithms"
  ]
};

export const hobbies: Hobby[] = [
  { 
    name: "Chess", 
    icon: "♟️", 
    color: "#F59E0B",
    description: "Strategizing moves on the 64 squares. Intra-IIT Gold Medalist."
  },
  { 
    name: "Playing Cricket", 
    icon: "🏏", 
    color: "#EC4899",
    description: "Love to compete and win games of cricket"
  },
  { 
    name: "Sketching", 
    icon: "✏️", 
    color: "#8B5CF6",
    description: "Capturing expressions through charcoal and graphite portraits."
  },
  { 
    name: "Reading", 
    icon: "📚", 
    color: "#10B981",
    description: "Exploring new worlds through fiction and tech blogs."
  },
  { 
    name: "Creative Writing", 
    icon: "✒️", 
    color: "#3B82F6",
    description: "Weaving thoughts into stories and poetry."
  },
  { 
    name: "Competitive Coding", 
    icon: "💻", 
    color: "#EF4444",
    description: "Solving complex algorithmic problems against the clock."
  }
];

export const contactInfo = {
  email: "aayushkgupta122@gmail.com",
  phone: "+91-8824453834",
  linkedin: "https://www.linkedin.com/in/aayush-kumar-gupta-7a6466214/",
  github: "https://github.com/Aayushgupta24?tab=repositories"
};

export const achievements: Achievement[] = [
  { 
    title: "Google Kickstart 2023", 
    description: "Google Kickstart 2023 farewell round: Secured Global Rank 2970.",
    color: "#EAB308" // Yellow
  },
  { 
    title: "", 
    description: "Got Selected for the MSME's Entrepreneurship Program 2023 for 1 Lakh grant.",
    color: "#3B82F6" // Blue
  },
  { 
    title: "Competitive Programming", 
    description: "Solved 1K+ problems on LeetCode. Spacilist on Codeforces. 4* on CodeChef.",
    color: "#10B981" // Green
  },
  { 
    title: "", 
    description: "Awarded Gold Medal on achieving 1st rank in Annual Urja 2023 Sports competition at Sports fest Meet.",
    color: "#F97316" // Orange
  }
];

