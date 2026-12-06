export interface NavLink {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  slug: string;
  subtitle: string;
  type: "Front-End" | "Full-Stack" | "Back-End" | "Mobile";
  institution: string;
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  image?: string;
  github?: string;
  demo?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
  projectSlug?: string;
}

export interface Certification {
  title: string;
  provider: string;
  year: string;
  image?: string;
}

export interface TechCategory {
  category: string;
  items: string[];
}

export interface ContactInfo {
  phone: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
  x?: string;
  instagram?: string;
  facebook?: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Professional Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Techstack", href: "#techstack" },
  { label: "Contact", href: "#contact" },
];

export const personalInfo = {
  name: "Zayd Kassimi",
  initials: "ZK",
  title: "Full-Stack Software Engineer",
  subtitle: "Digital Development & Information Systems",
  tagline:
    "Passionate about building high-performance web and mobile applications, from concept to deployment.",
  about: [
    "I'm Zayd Kassimi, a Web full-stack developer based in Morocco. I specialize in creating seamless and innovative web solutions, leveraging my skills in both front-end and back-end development to build dynamic and user-centric applications.",
    "As a Web full-stack developer, I specialize in crafting innovative web solutions that bring ideas to life. With a focus on both efficiency and creativity, I leverage my coding skills to develop dynamic, user-centric applications and websites. My expertise encompasses the full development lifecycle, from conceptualization to deployment, ensuring high-quality and impactful results.",
    "During my Web full-stack development, I honed skills in HTML5, CSS3, Sass (SCSS), JavaScript (ES6+), TypeScript, React.js, Next.js, Vue.js, Angular, Redux, Context API, Tailwind CSS, Bootstrap, Material UI, Responsive Design, Web Accessibility (WCAG), Progressive Web Apps (PWA), PHP, Laravel, Node.js, Express.js, Python, Django, Flask, Java, Spring Boot, REST API Development, GraphQL, Authentication & Authorization, JWT, OAuth 2.0, MVC Architecture, MySQL, PostgreSQL, MongoDB, SQLite, Redis, Database Design, Database Optimization, Git, GitHub, GitLab, Docker, Linux, API Testing, WordPress, Scrum, Object-Oriented Programming (OOP), Web Security. These skills have enabled me to create seamless end-to-end and interactive user experiences.",
  ],
  languages: [
    { name: "Arabic", level: "Fluent" },
    { name: "French", level: "Fluent" },
    { name: "English", level: "Intermediate" },
  ],
};

export const projects: Project[] = [
  {
    title: "Food Del",
    slug: "food-del",
    subtitle: "Food delivery platform",
    type: "Front-End",
    institution: "OFPPT",
    year: "2023",
    description:
      "Food Del is a comprehensive food delivery web application built with React and modern web technologies. The platform features a responsive design that works seamlessly across all devices, offering users an intuitive interface to browse through diverse food categories including Pizza, Chicken, Tacos, Pasta, Couscous, Tajine, Fish, and Pastilla. Key Features: Interactive menu exploration with category filtering, real-time shopping cart management with quantity controls, user authentication system with login/signup functionality, responsive design optimized for mobile and desktop, modern UI with smooth animations and transitions, complete e-commerce functionality with price calculations, and professional footer with company information and social links. The application demonstrates modern React development practices including Context API for state management, React Router for navigation, and component-based architecture.",
    highlights: ["Food Delivery", "React Application", "E-commerce", "Responsive Design", "Shopping Cart", "User Authentication", "Modern UI/UX", "Frontend Development"],
    stack: ["React.js", "React Router DOM", "Vite", "CSS3", "JavaScript ES6+", "Context API"],
    image: "/img/fooddel.png",
    github: "https://github.com/zaydkassimi/Food-Del",
  },
  {
    title: "Localize",
    slug: "localize",
    subtitle: "Dynamic web platform",
    type: "Full-Stack",
    institution: "",
    year: "2024",
    description:
      "Created a dynamic web platform enabling clients to showcase offerings, post ads, and engage users through a commenting and rating system. Mastering full-stack web development, I specialize in using ReactJS to build dynamic and responsive user interfaces. With my expertise in UI/UX design using Figma, I create attractive and intuitive layouts. Leveraging JSON data management and Git for version control, I ensure efficient project organization and smooth collaboration. Experienced in analyzing project requirements and creating technical specifications, I have successfully delivered projects that meet various client needs. This platform allows clients to showcase their offerings, post ads, and choose from a range of usage options, including a free option. Additionally, I implemented a commenting and rating system to facilitate visitor feedback and encourage engagement with the featured venues.",
    highlights: ["MongoDB", "React Js", "CSS", "Laravel", "Front end", "Full Stack"],
    stack: ["React.js", "Laravel", "Laravel Auth", "MongoDB", "CSS"],
    image: "/img/localize.png",
    github: "https://github.com/ZaYdKASSIMI/Localize",
  },
  {
    title: "Jewelry Store",
    slug: "jewelry-store",
    subtitle: "Online jewelry store",
    type: "Full-Stack",
    institution: "",
    year: "2024-2025",
    description:
      "This project is a fully functional online jewelry store built using HTML, CSS, and JavaScript, offering users the ability to browse and purchase elegant jewelry items such as diamond rings, gold necklaces, pearl earrings, and silver bracelets. The website features intuitive sorting by price, a dynamic shopping cart, and a responsive design for seamless browsing. Additionally, an admin dashboard provides comprehensive insights, including buyer information, top sales, and sales analytics, enabling efficient store management. This project combines a user-friendly interface with powerful backend functionality to deliver a complete e-commerce solution.",
    highlights: ["JavaScript", "HTML", "CSS", "FrontEnd", "BackEnd"],
    stack: ["JavaScript", "HTML", "CSS"],
    image: "/img/jewelrystore.png",
    github: "https://github.com/zaydkassimi/Jewelry-Store",
  },
  {
    title: "School Management",
    slug: "school-management",
    subtitle: "School management system",
    type: "Full-Stack",
    institution: "EMSI",
    year: "2025",
    description:
      "A modern web application built with Python Flask for educational institutions to manage student academic performance. The system features a robust authentication system with admin and student role-based access, comprehensive grade management across multiple modules, attendance tracking, and an advanced analytics dashboard with risk assessment capabilities. Key features include: Admin dashboard for complete student management, student self-registration and personal dashboard, real-time analytics and performance tracking, risk detection algorithms with configurable thresholds, data export functionality (CSV/Excel), responsive design with modern UI/UX, and secure session management with password hashing. The application uses SQLite database with automatic initialization and includes comprehensive testing.",
    highlights: ["School Management", "Education", "Flask", "Python", "Web Application", "Student Portal", "Grade Management", "Analytics Dashboard"],
    stack: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript", "Pandas", "OpenPyXL"],
    image: "/img/schoolmanagement.png",
    github: "https://github.com/zaydkassimi/school-management",
  },
  {
    title: "TodoManager",
    slug: "todomanager",
    subtitle: "Task management with JWT auth and priority tracking",
    type: "Full-Stack",
    institution: "",
    year: "2025",
    description:
      "TodoManager is a full-stack task management app — \"Where tasks become tales\" — with a clean, minimal light UI. Key Features: JWT authentication with register/login and 24-hour token expiry, task CRUD, smart filters (All / Active / Completed), a priority system with Low/Medium/High colour badges, due dates with overdue detection and visual warnings, per-user data isolation, and a responsive layout for desktop, tablet and mobile. The React 18 front end (Vite 5, Axios, React Router) talks to a Spring Boot 3.2 REST API secured with Spring Security and JWT, backed by PostgreSQL via Hibernate ORM with BCrypt password hashing.",
    highlights: ["React 18", "Spring Boot", "JWT Auth", "PostgreSQL", "Vite", "Smart Filters", "Priority Tracking", "Full Stack"],
    stack: ["React 18", "Vite 5", "Spring Boot 3.2", "Spring Security", "JWT", "PostgreSQL", "Hibernate", "Axios", "Lombok"],
    image: "/img/todomanager.png",
    github: "https://github.com/zaydkassimi/TodoManager",
  },
  {
    title: "Stock Management",
    slug: "stock-management",
    subtitle: "Inventory tracking system",
    type: "Full-Stack",
    institution: "",
    year: "2025",
    description:
      "A full-featured stock management application designed to streamline inventory control and business operations. The system provides real-time tracking of product quantities, automated stock level alerts, comprehensive transaction history, and detailed reporting capabilities. Built with Django framework, it includes user authentication, dashboard analytics, supplier management, client tracking, and automated inventory updates. The application helps businesses maintain optimal stock levels, track sales performance, manage supplier relationships, and generate insightful reports for better decision-making.",
    highlights: ["inventory management", "stock tracking", "business management", "dashboard", "reporting", "supplier management", "sales tracking"],
    stack: ["Django", "Python", "SQLite", "Bootstrap", "JavaScript", "HTML", "CSS", "Crispy Forms"],
    image: "/img/stockmanagement.png",
    github: "https://github.com/zaydkassimi/stock-management",
  },
  {
    title: "Knowledge & Skills Hub",
    slug: "knowledge-skills-hub",
    subtitle: "Educational management with role-based access control",
    type: "Full-Stack",
    institution: "",
    year: "2025",
    description:
      "Knowledge & Skills Hub is a comprehensive educational management system for institutions, built around role-based access control with six roles — Admin, Teacher, Student, Parent, HR Manager and Branch Manager. Key Features: complete user lifecycle management, HR records with leave requests and analytics, multi-branch management, student waiting list and enrollment, assignment creation/submission/grading, online class scheduling, student progress tracking, Google Sheets data synchronization, and a full reports & analytics system. The Next.js 14 front end (React, TypeScript, TailwindCSS) talks to an Express.js REST API secured with JWT authentication, backed by PostgreSQL.",
    highlights: ["Role-Based Access", "Next.js 14", "Express", "Assignments", "Online Classes", "HR Analytics", "Reports", "PostgreSQL"],
    stack: ["Next.js 14", "React", "TypeScript", "TailwindCSS", "Express", "Node.js", "PostgreSQL", "JWT"],
    image: "/img/knowledge-skills-hub.png",
    github: "https://github.com/zaydkassimi/knowledge-skills-hub",
  },
  {
    title: "M9ila",
    slug: "m9ila",
    subtitle: "Bilingual restaurant website & admin dashboard",
    type: "Full-Stack",
    institution: "",
    year: "2025-2026",
    description:
      "M9ila is a bilingual (French/Arabic) restaurant website and admin dashboard for a fast food restaurant in Casablanca, Morocco. The public site features a responsive landing page with hero, menu, about, delivery, gallery, testimonials and contact sections, full RTL layout support, an AI-powered chatbot for customer questions, online ordering with cart and checkout, and SEO optimization. The admin dashboard manages products, categories, orders, contacts, settings and admin users, backed by security hardening with rate limiting, brute-force lockout, CSP and HSTS headers, and CSRF protection.",
    highlights: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth", "Bilingual FR/AR", "RTL", "AI Chatbot", "Admin Dashboard"],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Prisma", "PostgreSQL", "NextAuth.js", "Zod", "Nodemailer"],
    image: "/img/m9ila.png",
    github: "https://github.com/zaydkassimi/M9ILA",
  },
  {
    title: "AutoLoc",
    slug: "autoloc",
    subtitle: "Premium car rental platform",
    type: "Full-Stack",
    institution: "",
    year: "2026",
    description:
      "Premium car rental platform for Morocco — online reservation system with a full admin dashboard, agent management, and real-time fleet tracking. Features a beautiful landing page, vehicle catalog with advanced filters, 5-step reservation flow with real-time availability check, PDF invoice generation, and role-based access for clients, agents, and admins.",
    highlights: ["Next.js 19", "React 19", "TypeScript", "Tailwind CSS 4", "Prisma 7", "PostgreSQL", "Admin Dashboard", "Full Stack"],
    stack: ["Next.js 19", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Prisma 7", "Neon PostgreSQL", "Framer Motion", "Recharts", "jsPDF"],
    image: "/img/autoloc.png",
    github: "https://github.com/zaydkassimi/AutoLoc",
    demo: "https://auto-location.vercel.app",
  },
  {
    title: "UEFA Champions League Tracker",
    slug: "champions-league-tracker",
    subtitle: "Real-time league tracker",
    type: "Full-Stack",
    institution: "",
    year: "2026",
    description:
      "Real-time UEFA Champions League tracker — follow every match of the 2025/26 season, check live scores, explore results by stage, and dive into the full history of UCL winners since 1956.",
    highlights: ["UEFA", "ChampionsLeague", "UCL", "Football", "LiveScores", "NextJS", "React", "TypeScript", "TailwindCSS", "FramerMotion"],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "SWR", "football-data.org API"],
    image: "/img/championsleague.png",
    github: "https://github.com/zaydkassimi/UCL",
    demo: "https://ucl-championsleague.vercel.app/",
  },
  {
    title: "Real Madrid Store App",
    slug: "real-madrid-store-app",
    subtitle: "Android shopping app",
    type: "Mobile",
    institution: "",
    year: "2026",
    description:
      "The Real Madrid Store App is an unofficial, high-quality Android application dedicated to the most successful football club in history. Built with modern Android technologies, it offers fans a complete shopping experience for the 2025/26 season jerseys, training gear, and official merchandise. Key Features: Browse the full Real Madrid 2025/26 collection with beautiful product images, AI Chatbot powered locally by DeepSeek-R1:8b via Ollama (100% offline & free), Camera integration, Store Locator using Google Maps, Near Me feature, Cart, Checkout & Wishlist with persistent sessions, and stunning dark UI in Real Madrid Navy, White & Gold colors.",
    highlights: ["Android App", "Jetpack Compose", "Real Madrid", "AI Chatbot", "Offline AI", "Shopping App", "Store Locator", "Kotlin", "Football"],
    stack: ["Kotlin", "Jetpack Compose", "Android", "MVVM", "Retrofit", "Ollama", "DeepSeek", "Google Maps"],
    image: "/img/rmaapp.png",
    github: "https://github.com/zaydkassimi/RealMadridStore-Application",
  },
  {
    title: "Hsabi",
    slug: "hsabi",
    subtitle: "Stock management SaaS",
    type: "Full-Stack",
    institution: "",
    year: "2026",
    description:
      "Hsabi is a modern, intuitive, and high-performance Stock Management SaaS designed for small to medium businesses. It provides a seamless experience for tracking inventory, managing stock levels, and showcasing products through a public storefront. Key Features: Secure Authentication with JWT, Product Management (CRUD + stock tracking), Stock Movements with detailed history, Low Stock Alerts & Smart Analytics, Public Storefront for sharing product catalog, CSV Export for inventory reports, and Fully Responsive (Desktop + Mobile).",
    highlights: ["Full Stack", "SaaS", "Inventory Management", "Stock Management", "React", "Node.js", "PostgreSQL", "Prisma", "Dashboard", "Business Tool"],
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL", "JWT"],
    image: "/img/hsabi.png",
    github: "https://github.com/zaydkassimi/hsabi",
    demo: "https://hsabi.vercel.app/",
  },
  {
    title: "DrawCalc",
    slug: "drawcalc",
    subtitle: "AI-powered math tool",
    type: "Full-Stack",
    institution: "",
    year: "2026",
    description:
      "DrawCalc is a handwriting calculator that uses Google Gemini AI to recognize math expressions drawn on a canvas with your mouse. No keyboard needed — just draw something like 15 + 5 and get the answer instantly. Built with Next.js 14, TypeScript, and Tailwind CSS with a clean minimal design and dark mode support.",
    highlights: ["AI", "Calculator", "Canvas", "Handwriting", "Next.js", "Google Gemini"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Google Gemini AI"],
    image: "/img/drawcalc.png",
    github: "https://github.com/zaydkassimi/DrawCalc",
    demo: "https://drawcalc.vercel.app/",
  },
  {
    title: "TaskFlow",
    slug: "taskflow",
    subtitle: "Collaborative project management platform",
    type: "Full-Stack",
    institution: "",
    year: "2026",
    description:
      "TaskFlow is a full-stack project management platform that helps teams organise projects, assign tasks, track progress across a Kanban board, and stay in sync through comments and an activity feed. It pairs a Spring Boot REST API with a modern Next.js front end and is designed around role-based access control. Key Features: JWT authentication with a rotating httpOnly refresh token and BCrypt password hashing, three-role access control (Admin, Manager, Member) enforced at controller and service layers, projects with lifecycle status and member lists, tasks moving through a four-stage workflow (TODO, IN_PROGRESS, IN_REVIEW, DONE) with priority, due dates, assignees and status/priority/assignee filtering, task comments, a per-project activity feed recording key events, a personal dashboard summarising projects and task counts, and a responsive Next.js 16 UI with authentication flows, project views, a Kanban board and admin pages. The schema is versioned with Flyway, and the backend is tested with JUnit 5, Mockito, MockMvc and Testcontainers.",
    highlights: ["Spring Boot", "Java 21", "Next.js 16", "TypeScript", "PostgreSQL", "JWT Auth", "Role-Based Access Control", "Kanban Board", "Full Stack"],
    stack: ["Java 21", "Spring Boot 4.1", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "PostgreSQL 17", "JWT", "Docker"],
    image: "/img/taskflow.png",
    github: "https://github.com/zaydkassimi/TaskFlow",
  },
  {
    title: "Sage X3 Intervention Manager",
    slug: "sage-x3-intervention-manager",
    subtitle: "Technical intervention management integrated into Sage X3 V12",
    type: "Full-Stack",
    institution: "Inetum",
    year: "2026",
    description:
      "A complete technical intervention management solution integrated into the Sage X3 V12 ERP system, developed during an internship at Inetum. The solution enables employees to create intervention requests, managers to assign or reject them, and technicians to write reports and close interventions. Built with Next.js for the web interface, Auth.js for authentication, Prisma + SQLite for local auth storage, and SOAP Web Services for ERP communication. Business logic implemented in Sage X3 4GL handles the full lifecycle — from creation to closure — with role-based access control across all three user profiles.",
    highlights: ["Sage X3 V12", "ERP Integration", "SOAP", "4GL", "Next.js", "Auth.js", "Prisma", "Role-Based Access Control", "Full Stack"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Auth.js", "Prisma", "SQLite", "SOAP", "Sage X3 V12", "4GL"],
    image: "/img/Sage-X3-Intervention-Manager.png",
  },
  {
    title: "Portfolio",
    slug: "portfolio",
    subtitle: "Full-stack portfolio with admin dashboard",
    type: "Full-Stack",
    institution: "",
    year: "2026",
    description:
      "My personal portfolio website built with Next.js and Tailwind CSS. Featuring animated backgrounds, browser mockup project cards, GSAP scroll effects, and a VS Code-inspired design. Showcasing my projects, skills, and experience as a full-stack developer. This project demonstrates my expertise in modern web development, from responsive design to interactive animations, creating a unique and engaging user experience that reflects my technical skills and creative vision.",
    highlights: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion", "Full Stack"],
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    image: "/img/portfolio.png",
    github: "https://github.com/zaydkassimi/myownportfolio",
  },
  {
    title: "E-Bank Microservices",
    slug: "ebank-microservices",
    subtitle: "Distributed e-banking system with Eureka discovery, API gateway & AI bot",
    type: "Back-End",
    institution: "",
    year: "2026",
    description:
      "A distributed e-banking system built with Spring Boot 3.4 and Spring Cloud, split into five independently running services registered on a Netflix Eureka server: discovery, customer, ebank, gateway and ebank-bot. customer-service manages customers with Spring Data JPA and an in-memory H2 database, ebank-service exposes bank accounts through OpenFeign with Resilience4j circuit-breaker fallbacks, and a reactive Spring Cloud Gateway routes traffic dynamically via Eureka. ebank-bot adds a Telegram and Discord assistant powered by Spring AI and MCP. The Eureka dashboard screenshot shows all five services registered and UP, proving the full architecture running end to end.",
    highlights: [
      "Spring Cloud",
      "Netflix Eureka",
      "OpenFeign",
      "Resilience4j",
      "Spring Cloud Gateway",
      "Spring AI",
      "Microservices",
    ],
    stack: ["Java", "Spring Boot", "Spring Cloud", "Eureka", "OpenFeign", "Resilience4j", "H2", "Spring AI", "MCP"],
    image: "/img/ebank-microservices.png",
    github: "https://github.com/zaydkassimi/ebank-microservices-spring-cloud",
  },
];

export const education: Education[] = [
  {
    degree: "Computer Engineering and Networks",
    institution: "EMSI",
    period: "Since 2024",
    description: "Specialized engineering program in information systems and software development.",
  },
  {
    degree: "Digital Development with Full Stack Web Option",
    institution: "OFPPT",
    period: "2022 — 2024",
    description: "Technician training specializing in full stack web development.",
  },
  {
    degree: "Scientific Baccalaureate (Physics)",
    institution: "Hassan Bno Tabit High School",
    period: "2021 — 2022",
  },
];

export const experience: Experience[] = [
  {
    role: "Sage X3 Developer Intern",
    company: "Inetum",
    period: "July — August 2026",
    description:
      "Designed and developed a technical intervention management solution integrated into the Sage X3 V12 ERP. Built a modern web interface with Next.js for three user roles (Employee, Manager, Technician), connected to Sage X3 via SOAP Web Services, with 4GL business logic handling the full intervention lifecycle.",
    skills: [
      "Sage X3 V12",
      "4GL",
      "SOAP Web Services",
      "Next.js",
      "Auth.js",
      "Prisma",
      "SQLite",
      "Role-Based Access Control",
    ],
    projectSlug: "sage-x3-intervention-manager",
  },
];

export const certifications: Certification[] = [
  {
    title: "AZ-400 DevOps",
    provider: "Coursera",
    year: "2026",
    image: "/img/AZ-400 DevOps.png",
  },
  {
    title: "Agile Project Management",
    provider: "Google",
    year: "2026",
    image: "/img/Agile Project Management.png",
  },
  {
    title: "React Basics",
    provider: "Meta",
    year: "2025",
    image: "/img/React Basics.png",
  },
  {
    title: "React Native",
    provider: "Meta",
    year: "2025",
    image: "/img/React Native.png",
  },
  {
    title: "Successful Negotiation",
    provider: "University of Michigan",
    year: "2025",
    image: "/img/Successful Negotiation.png",
  },
  {
    title: "Software Engineering: Software Design and Project Management",
    provider: "Coursera | University of Alberta",
    year: "2025",
    image: "/img/SoftwareEngineeringSoftwareDesignandProjectManagement.png",
  },
  {
    title: "Interactivity with JavaScript",
    provider: "Coursera | University of Michigan",
    year: "2025",
    image: "/img/Interactivity with JavaScript.png",
  },
  {
    title: "The Unix Workbench",
    provider: "Coursera | Johns Hopkins University",
    year: "2025",
    image: "/img/The Unix Workbench.png",
  },
  {
    title: "Object-Oriented Programming (in C++)",
    provider: "Coursera | EPFL",
    year: "2025",
    image: "/img/Introduction à la programmation orientée objet (en C++).png",
  },
  {
    title: "Python Essentials",
    provider: "CISCO",
    year: "2024",
    image: "/img/Python Essential.jpg",
  },
  {
    title: "Using Python to Access Web Data",
    provider: "Coursera | University of Michigan",
    year: "2025",
    image: "/img/Using Python to Access Web Data.png",
  },
];

export const techstack: TechCategory[] = [
  {
    category: "Front-End",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Next.js", "Angular", "Bootstrap", "WordPress", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Back-End",
    items: ["PHP", "Laravel", "Symfony", "Java", "C++", "C#", "Python", "Django", ".NET", "Node.js", "Firebase", "Auth.js", "Spring (Boot, Security, Cloud)", "Microservices", "Apache Kafka", "Express.js", "Prisma ORM", "JWT"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Flutter", "Kotlin", "Dart"],
  },
  {
    category: "Databases",
    items: ["MySQL", "SQLite", "Firestore", "MongoDB", "Oracle", "PostgreSQL", "SQL Server", "PL/SQL"],
  },
  {
    category: "Dev Tools",
    items: ["VS Code", "XAMPP", "MongoDB Compass", "StarUML"],
  },
  {
    category: "UI/UX",
    items: ["Figma"],
  },
  {
    category: "ERP / Integration",
    items: ["Sage X3", "4GL", "SOAP Web Services", "Odoo"],
  },
  {
    category: "Version Control",
    items: ["Git", "GitHub", "GitLab"],
  },
  {
    category: "AI & Data",
    items: ["Spring AI", "Machine Learning", "Big Data", "RAG", "Data Exploration"],
  },
  {
    category: "DevOps",
    items: ["Docker", "Kubernetes", "Azure DevOps", "CI/CD", "Linux"],
  },
];

export const contactInfo: ContactInfo = {
  phone: "+212 693-176-901",
  email: "zaydkassiimi@gmail.com",
  location: "Casablanca, Morocco",
  linkedin: "https://linkedin.com/in/zayd-kassimi",
  github: "https://github.com/zaydkassimi",
  website: "https://zaydkassimi.me",
  x: "https://x.com/zaydkassimii",
  instagram: "https://www.instagram.com/zaydkassimii/",
  facebook: "https://www.facebook.com/zaydkassimii",
};
