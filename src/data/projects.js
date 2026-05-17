export const projects = [
  {
    slug: "jnanagni",
    title: "JNANAGNI",
    subtitle: "High-Performance Event Engine",
    role: "Solo Architect & Full-Stack Developer",
    status: "Production",
    featured: true,
    description:
      "Engineered a complete event management ecosystem from scratch — supporting 10,000+ users with sub-200ms API latency. Built with a relentless focus on scalability, security, and developer experience.",
    longDescription:
      "JNANAGNI is a full-scale event management platform designed to handle the complexity of large-scale college events. From team registrations to real-time attendance tracking, automated certificate generation, and granular role-based access control — every feature was architected to solve real operational bottlenecks. The system handles concurrent load gracefully, with optimized MongoDB queries, intelligent caching strategies, and a CI/CD pipeline that ensures zero-downtime deployments.",
    features: [
      "Granular RBAC system with 9+ custom roles",
      "'No-Code' dynamic form builder for event organizers",
      "Real-time QR-based attendance tracking",
      "Automated PDF certificate generation & distribution",
      "CI/CD pipeline with GitHub Actions & Docker",
      "Team invitation system with email-based workflows",
      "Results publication lifecycle (draft → publish)",
      "Admin dashboard with real-time analytics",
    ],
    tech: ["Next.js", "MongoDB", "JWT", "GitHub Actions", "Docker", "AWS", "Vercel", "Node.js", "Express.js"],
    metrics: [
      { value: "10K+", label: "Users Served" },
      { value: "<200ms", label: "API Latency" },
      { value: "9+", label: "RBAC Roles" },
      { value: "Zero", label: "Downtime" },
    ],
    links: {
      github: "https://github.com/imdevraj069",
      live: null,
      documentation: null,
    },
    architecture: [
      "Next.js 14 App Router with Server Components",
      "MongoDB with Mongoose ODM & optimized indexing",
      "JWT-based auth with refresh token rotation",
      "Docker containerized deployment on AWS",
      "GitHub Actions CI/CD with automated testing",
      "Vercel Edge Functions for serverless compute",
    ],
    challenges: [
      "Designing a flexible RBAC system that scales with 9+ role types without complexity overhead",
      "Building a no-code form builder that generates dynamic validation schemas at runtime",
      "Optimizing QR code scanning for 500+ concurrent attendees with real-time sync",
      "Implementing zero-downtime deployments with Docker blue-green strategy",
    ],
    color: "#38bdf8",
  },
  {
    slug: "ai-tutor",
    title: "AI Tutor Platform",
    subtitle: "Intelligent Learning Companion",
    role: "Full-Stack Developer & AI Engineer",
    status: "Production",
    featured: false,
    description:
      "Production-ready AI tutoring application with concept explanation, conversational doubt solving, quiz generation, and progress tracking.",
    longDescription:
      "An AI-powered educational platform that leverages Google's Gemini API to provide personalized learning experiences. The system features three distinct AI modes: structured concept explanation with visual aids, conversational doubt-solving that maintains context, and adaptive quiz generation that evaluates understanding. Built with a modular Express.js backend and a responsive Next.js frontend featuring a dark-themed, premium UI with real-time streaming responses.",
    features: [
      "Structured concept explanation with visual aids",
      "Conversational doubt solving with context retention",
      "Adaptive quiz generation & automated evaluation",
      "Progress tracking dashboard with analytics",
      "Real-time streaming AI responses",
      "Topic-based learning paths",
      "Performance analytics & weak area identification",
    ],
    tech: ["Next.js", "Express.js", "MongoDB", "Gemini API", "WebSockets", "Node.js"],
    metrics: [
      { value: "3", label: "AI Modes" },
      { value: "Real-time", label: "Streaming" },
      { value: "Adaptive", label: "Quizzes" },
      { value: "Full", label: "Analytics" },
    ],
    links: {
      github: "https://github.com/imdevraj069",
      live: null,
      documentation: null,
    },
    architecture: [
      "Next.js App Router with dark-themed UI",
      "Express.js modular backend with service layer",
      "MongoDB for user data & progress persistence",
      "Google Gemini API integration with streaming",
      "WebSocket connections for real-time interactions",
    ],
    challenges: [
      "Designing prompt engineering strategies for three distinct AI modes",
      "Implementing real-time streaming with proper error handling and retry logic",
      "Building an adaptive quiz system that adjusts difficulty based on performance",
    ],
    color: "#8b5cf6",
  },
  {
    slug: "suryanexa",
    title: "SuryaNexa Solar Marketplace",
    subtitle: "Multi-Tenant Solar Energy Platform",
    role: "Backend Architect",
    status: "Production",
    featured: false,
    description:
      "Multi-tenant RESTful API for a solar energy marketplace with JWT/OAuth 2.0 authentication, custom recommendation engine, and scalable MongoDB architecture.",
    longDescription:
      "SuryaNexa is a comprehensive solar energy marketplace API that connects solar panel vendors, installers, and consumers. The platform features a sophisticated multi-tenant architecture with tenant isolation, a custom recommendation engine that matches users with optimal solar solutions based on location, energy consumption, and budget. The system handles complex quotation workflows, vendor management, and automated lead distribution.",
    features: [
      "Multi-tenant architecture with data isolation",
      "JWT + OAuth 2.0 authentication system",
      "Custom solar panel recommendation engine",
      "Automated quotation generation with PDF export",
      "Vendor management & lead distribution",
      "GIS-based location services integration",
      "Agent role management & performance tracking",
      "Scalable MongoDB schema design",
    ],
    tech: ["Node.js", "MongoDB", "Express", "JWT", "OAuth 2.0", "REST APIs", "Docker", "Nginx"],
    metrics: [
      { value: "Multi", label: "Tenant" },
      { value: "OAuth 2.0", label: "Auth" },
      { value: "Custom", label: "Recommendations" },
      { value: "Automated", label: "Quotations" },
    ],
    links: {
      github: "https://github.com/imdevraj069",
      live: null,
      documentation: null,
    },
    architecture: [
      "Express.js REST API with layered architecture",
      "MongoDB with tenant-scoped collections",
      "JWT + OAuth 2.0 with role-based middleware",
      "Docker + Nginx reverse proxy deployment",
      "Custom recommendation algorithm",
    ],
    challenges: [
      "Designing tenant isolation while maintaining query performance",
      "Building a recommendation engine with limited solar irradiance data",
      "Implementing complex quotation workflows with multiple approval stages",
    ],
    color: "#f59e0b",
  },
  {
    slug: "oso-ecommerce",
    title: "OSO E-Commerce Platform",
    subtitle: "Full-Stack Organic Marketplace",
    role: "Full-Stack Developer",
    status: "Production",
    featured: false,
    description:
      "Full-stack organic e-commerce platform with admin panel, product management, cart, checkout, payments (Razorpay), order tracking, and Dockerized deployment.",
    longDescription:
      "OSO is a complete organic products e-commerce platform built from the ground up. It features a consumer-facing storefront with product browsing, cart management, Razorpay payment integration, and order tracking. The admin panel provides comprehensive product management, inventory tracking, order processing, and sales analytics. The entire stack is containerized with Docker and deployed behind an Nginx gateway for production reliability.",
    features: [
      "Product catalog with advanced filtering & search",
      "Shopping cart with real-time price calculation",
      "Razorpay payment gateway integration",
      "Order tracking with status notifications",
      "Admin panel with inventory management",
      "Sales analytics dashboard",
      "Redis caching for performance optimization",
      "Dockerized deployment with Nginx gateway",
    ],
    tech: ["React", "Node.js", "MongoDB", "Docker", "Redis", "Nginx", "Razorpay"],
    metrics: [
      { value: "Full", label: "Stack" },
      { value: "Razorpay", label: "Payments" },
      { value: "Redis", label: "Caching" },
      { value: "Docker", label: "Deploy" },
    ],
    links: {
      github: "https://github.com/imdevraj069",
      live: null,
      documentation: null,
    },
    architecture: [
      "React SPA with component-driven architecture",
      "Node.js + Express REST API backend",
      "MongoDB with Mongoose ODM",
      "Redis caching layer for frequently accessed data",
      "Docker Compose multi-service deployment",
      "Nginx reverse proxy with SSL termination",
    ],
    challenges: [
      "Implementing idempotent payment processing with Razorpay webhooks",
      "Designing a real-time inventory system that handles concurrent purchases",
      "Optimizing product search with MongoDB text indexes and Redis caching",
    ],
    color: "#22c55e",
  },
  {
    slug: "nvs-bookstore",
    title: "NVS Bookstore",
    subtitle: "Content Management & Bookstore System",
    role: "Full-Stack Developer",
    status: "Production",
    featured: false,
    description:
      "Complete bookstore management system with rich text editor, image library, blog system, and Cloudflare tunnel deployment.",
    longDescription:
      "NVS Bookstore is a comprehensive content management and e-commerce platform for a bookstore. It features a rich text editor for creating and managing book descriptions and blog posts, an image library system for managing product photos, and a full blog CMS. The platform is deployed using Cloudflare Tunnels for secure, low-latency access with Nginx handling static file serving and request routing.",
    features: [
      "Rich text editor for content creation",
      "Image library with upload & management",
      "Blog CMS with categories & tags",
      "Book catalog with search & filters",
      "User authentication & profiles",
      "Cloudflare Tunnel deployment",
      "Nginx static file serving",
      "Responsive mobile-first design",
    ],
    tech: ["Next.js", "Express.js", "MongoDB", "Nginx", "Cloudflare"],
    metrics: [
      { value: "CMS", label: "Built-in" },
      { value: "Rich", label: "Text Editor" },
      { value: "CDN", label: "Optimized" },
      { value: "Secure", label: "Tunnels" },
    ],
    links: {
      github: "https://github.com/imdevraj069",
      live: null,
      documentation: null,
    },
    architecture: [
      "Next.js with server-side rendering",
      "Express.js API with file upload handling",
      "MongoDB for content & product storage",
      "Cloudflare Tunnel for secure deployment",
      "Nginx for static asset serving & routing",
    ],
    challenges: [
      "Building a custom rich text editor with image embedding capabilities",
      "Implementing efficient file upload with progressive image optimization",
      "Configuring Cloudflare Tunnels for zero-trust access to self-hosted infrastructure",
    ],
    color: "#22d3ee",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug) || null;
}

export function getFeaturedProject() {
  return projects.find((p) => p.featured) || projects[0];
}
