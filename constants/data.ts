import { NavItem, PersonalInfo, Project, Experience, SkillCategory } from "@/types";

export const navItems: NavItem[] = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export const personalInfo: PersonalInfo = {
  name: "Mohammad Khan",
  role: "Full Stack Engineer",
  positioningStatement: "Bridging the gap between robust backend systems and intuitive frontend experiences.",
  credibilityIndicator: "Built scalable full-stack applications integrating React, Spring Boot, and robust data architectures.",
  email: "khanMohammad4004@gmail.com",
  github: "https://github.com/Khan2001631",
  linkedin: "https://www.linkedin.com/in/mkhan-connect/",
  aboutText: "I am a Full Stack Developer with hands-on experience building real-world applications. My background spans developing responsive frontend experiences using React and TypeScript, engineering backend services using Spring Boot and ColdFusion, and seamlessly integrating them. I focus on writing clean, scalable code and solving deep technical problems. Beyond just writing code, I care about system design, performance optimization, and creating applications that drive real business value.",
};

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Full-Stack E-Commerce Platform",
    problemStatement: "Designed a scalable platform to manage product catalogs, secure authentication, and reliable checkout while handling concurrent user interactions.",
    
    solution: "Built a full-stack e-commerce application with modular Spring Boot architecture, supporting secure payments, real-time inventory updates, and optimized API performance.",

    keyFeatures: [
      "JWT-based authentication with secure password hashing (bcrypt)",
      "Interactive cart and checkout flow with state management",
      "Search, filtering, and sorting for enhanced product discovery",
      "User dashboard for order tracking and account management"
    ],

    techStack: ["React", "TypeScript", "Tailwind CSS", "Spring Boot", "MySQL", "Razorpay"],

    advancedConcept: "Implemented API rate limiting using Leaky Bucket and Token Bucket algorithms, and designed event-driven email notifications using publishers and consumers to decouple services.",

    githubUrl: "https://github.com/Khan2001631/ecommerce",
    // liveUrl: "https://ecommerce.example.com"
  },

  {
    id: "project-2",
    title: "Quiz Galaxy (AI-Powered Assessment Platform)",
    
    problemStatement: "Needed a flexible assessment system supporting multiple user roles, dynamic question creation, and evaluation beyond traditional MCQs.",

    solution: "Developed a full-stack quiz platform with role-based workflows, dynamic question handling, and support for AI-assisted evaluation of descriptive answers.",

    keyFeatures: [
      "Role-based access control (Admin/User) with protected routes",
      "Dynamic quiz creation and management system",
      "Support for both MCQs and text-based answers",
      "Real-time scoring and quiz session handling"
    ],

    techStack: ["React", "TypeScript", "Tailwind CSS", "Spring Boot", "LangChain", "Weaviate"],

    advancedConcept: "Will implement Integrated vector database (Weaviate) with LangChain to enable semantic evaluation and retrieval-based processing for descriptive answers.",

    githubUrl: "https://github.com/Khan2001631/QuizGalaxy"
  }
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Full Stack Developer",
    company: "Braindoos Solutions",
    period: "Feb 2024 - Present",
    impact: [
      "Contributed to the development of an Agentic AI platform (Bluecallom.AI), enabling users to automate workflows and generate AI-driven solutions.",
      "Built and optimized scalable frontend modules using React, Redux Toolkit, and TypeScript, enhancing application responsiveness and user experience.",
      "Designed and implemented backend business logic using ColdFusion and MySQL, improving data processing efficiency and API performance.",
      "Developed and integrated RESTful APIs to ensure seamless communication between frontend and backend systems.",
      "Implemented secure authentication, validation, and error-handling mechanisms to maintain data integrity and reliable application workflows.",
      "Collaborated within a cross-functional team to deliver features, resolve production issues, and improve overall code quality and maintainability."
    ],
    techUsed: ["React", "Redux Toolkit", "TypeScript", "ColdFusion", "MySQL", "REST APIs"]
  }
];

export const skills: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Bootstrap"
    ]
  },
  {
    title: "Backend",
    skills: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Spring Data JPA",
      "ColdFusion",
      "REST APIs",
      "JWT Authentication"
    ]
  },
  {
    title: "Database & Tools",
    skills: [
      "MySQL",
      "Git",
      "Postman"
    ]
  }
];
