// Centralized portfolio data - Modern & Professional

// Personal Data
export const personalData = {
  name: "Mehmood Shaida",
  title: "Front-End Developer & Creative Designer",
  tagline: "Bridging Digital Innovation with Visual Excellence",
  location: "Topi (Swabi), Khyber Pakhtunkhwa, Pakistan",
  email: "urchin710@gmail.com",
  phone: "+92 (349) 951-8338",
  resumeUrl: "/2023MYResume_CV.pdf",
  logo: "/Mehmood_Logo.png",

  intro: {
    greeting: "Hi, I'm",
    role: "Front-End Developer & Creative Designer",
    description:
      "Crafting immersive digital experiences by merging cutting-edge web technologies with strategic visual design. I build responsive, scalable applications while ensuring brand consistency and optimal user engagement across all platforms.",
    cta: "View My Work",
  },

  bio: {
    title: "Passionate Web Developer & Graphic Designer",
    description: [
      "Seasoned Front-End Developer with 5+ years of comprehensive experience in modern web technologies and graphic design. Expert in React.js ecosystem, responsive design principles, and creating visually compelling digital interfaces that align with business objectives.",
      "Trusted by prestigious organizations including Pakistan Army divisions, Bata Shoes, Cherat Packaging, and various SMEs. Proven ability to deliver end-to-end digital solutions—from conceptual design and branding to full-stack development and deployment.",
      "Specialized in transforming complex requirements into elegant, user-friendly applications while maintaining brand integrity across web and print media. Adept at collaborative environments and client-facing roles, consistently delivering projects that exceed expectations.",
    ],
  },
  socialLinks: {
    github: "https://github.com/MinorMinion",
    linkedin: "#", // TODO: Add your LinkedIn URL
    facebook: "#", // TODO: Add your Facebook URL if needed
    instagram: "#", // TODO: Add your Instagram URL if needed
  },
};

// Navigation Items - MAKE SURE THIS EXPORT EXISTS
export const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

// Skills Data with valid Lucide icon names
export const skillsData = [
  // Core Frontend Technologies
  {
    name: "React.js",
    level: 80,
    category: "core-frontend",
    icon: "Atom",
    description: "Advanced component architecture & hooks",
  },
  {
    name: "Next.js",
    level: 40,
    category: "core-frontend",
    icon: "Layout",
    description: "SSR, SSG & full-stack applications",
  },
  {
    name: "JavaScript",
    level: 90,
    category: "core-frontend",
    icon: "Code",
    description: "ES6+, modern syntax & patterns",
  },
  {
    name: "HTML5/CSS3",
    level: 95,
    category: "core-frontend",
    icon: "FileCode",
    description: "Semantic markup & modern CSS",
  },

  // Build Tools & Development
  {
    name: "Vite",
    level: 80,
    category: "development-tools",
    icon: "Zap",
    description: "Fast build tool & dev server",
  },
  {
    name: "VS Code",
    level: 80,
    category: "development-tools",
    icon: "Code2",
    description: "Primary code editor",
  },
  {
    name: "Git/GitHub",
    level: 90,
    category: "development-tools",
    icon: "GitBranch",
    description: "Version control & collaboration",
  },
  {
    name: "Npm",
    level: 80,
    category: "development-tools",
    icon: "Package",
    description: "Package management",
  },

  // Styling & UI Frameworks
  {
    name: "Tailwind CSS",
    level: 90,
    category: "styling-ui",
    icon: "Palette",
    description: "Utility-first CSS framework",
  },
  {
    name: "Ant Design",
    level: 80,
    category: "styling-ui",
    icon: "Layout",
    description: "Enterprise UI components",
  },
  {
    name: "Framer Motion",
    level: 60,
    category: "styling-ui",
    icon: "Move",
    description: "Advanced animations",
  },

  // State Management
  {
    name: "Redux Toolkit",
    level: 70,
    category: "state-management",
    icon: "Database",
    description: "Predictable state container",
  },
  {
    name: "Context API",
    level: 80,
    category: "state-management",
    icon: "Layers",
    description: "React native state management",
  },
  {
    name: "Axios",
    level: 70,
    category: "state-management",
    icon: "Network",
    description: "HTTP client & API integration",
  },

  // Design & Creative Tools
  {
    name: "Figma",
    level: 40,
    category: "design-tools",
    icon: "Figma",
    description: "UI/UX design & prototyping",
  },
  {
    name: "CorelDraw",
    level: 95,
    category: "design-tools",
    icon: "PenTool",
    description: "Vector graphics & illustration",
  },
  {
    name: "Photoshop",
    level: 80,
    category: "design-tools",
    icon: "Camera",
    description: "Photo editing & digital art",
  },
  {
    name: "Canva",
    level: 70,
    category: "design-tools",
    icon: "Image",
    description: "Quick design solutions",
  },
];

// Skill categories for filtering
export const skillCategories = [
  { id: "all", name: "All Skills" },
  { id: "core-frontend", name: "Core Frontend" },
  { id: "styling-ui", name: "Styling & UI" },
  { id: "state-management", name: "State Management" },
  { id: "design-tools", name: "Design Tools" },
  { id: "development-tools", name: "Development Tools" },
];

// Projects Data
export const projectsData = [
  {
    id: 1,
    title: "Modern SaaS Dashboard",
    description:
      "A comprehensive analytics dashboard with real-time data visualization, user management, and interactive reporting features built with React and modern charting libraries.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Recharts", "Context API"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "E-commerce Solution Platform",
    description:
      "Full-stack e-commerce application featuring user authentication, shopping cart, payment integration, and admin dashboard for product and order management.",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe", "JWT"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Brand Identity & UI System",
    description:
      "Complete brand identity package including logo design, style guide, and responsive website implementation for a retail client, ensuring consistent branding across digital and print media.",
    tags: ["Figma", "React", "CorelDraw", "Photoshop", "Responsive Design"],
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
  },
];
