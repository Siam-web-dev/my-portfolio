export const projectsData = [
  {
    id: "1",
    slug: "pizzahub",
    title: "PizzaHub",
    shortDescription:
      "A full-stack pizza ordering and delivery platform with product & order management, role-based access (Customer, Vendor, Admin), and vendor subscriptions.",
    description:
      "PizzaHub is a full-stack pizza ordering and delivery web application backed by an Express.js and MongoDB server. It implements full CRUD operations, role-based access control across Customer, Vendor, and Admin roles, and subscription functionality for vendors.",
    category: "Full-Stack Web App",
    technologies: [
      "Next.js",
      "React",
      "Express.js",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    liveUrl: "https://pizzahub-two-fawn.vercel.app/",
    githubUrl: "https://github.com/Siam-web-dev/pizzahub",
    image: "/images/projects/pizzahub.png",
    featured: true,
    status: "Live",
    highlights: [
      "Role-based access control (Customer, Vendor, Admin)",
      "Vendor subscription system & management",
      "Full CRUD operations via Express.js & MongoDB backend",
    ],
    purpose:
      "Multi-vendor food ordering platforms require distinct workflows for customers browsing menus, vendors managing their storefronts and subscriptions, and admins overseeing the ecosystem. PizzaHub was built to deliver a complete full-stack solution with secure role-based permissions and real database persistence.",
    features: [
      {
        title: "Role-Based Access Control",
        description:
          "Dedicated permissions and dashboards tailored for Customer, Vendor, and Admin accounts.",
      },
      {
        title: "Vendor Subscription System",
        description:
          "Subscription plans built for vendors to activate and manage their store presence on the platform.",
      },
      {
        title: "Full CRUD Operations",
        description:
          "Create, read, update, and delete products, orders, and user data seamlessly through backend APIs.",
      },
      {
        title: "Express.js & MongoDB Backend",
        description:
          "Connected Next.js frontend with a structured Node.js/Express.js server and MongoDB database.",
      },
    ],
    challenges: [
      "Designing clean role-based authorization boundaries for Customer, Vendor, and Admin workflows.",
      "Integrating vendor subscription status with product listing and order management endpoints.",
      "Maintaining responsive, intuitive dashboards across all three user roles.",
    ],
    learnings: [
      "Architecting full-stack REST APIs with Express.js, Node.js, and MongoDB.",
      "Implementing Role-Based Access Control (RBAC) across frontend routes and backend APIs.",
      "Managing end-to-end CRUD workflows and subscription logic in a Next.js application.",
    ],
  },
  {
    id: "2",
    slug: "social-development-platform",
    title: "Social Development Platform",
    shortDescription:
      "A full-stack community event management system for creating, discovering, joining, and managing social development and volunteer events.",
    description:
      "Social Development Platform is a full-stack community web application powered by a dedicated Express.js backend server, MongoDB, and JWT authentication. Users can create events, join volunteer activities, track joined events, and perform full CRUD operations through protected API routes.",
    category: "Full-Stack Web App",
    technologies: [
      "Next.js",
      "React",
      "Express.js",
      "Node.js",
      "MongoDB",
      "JWT",
    ],
    liveUrl: "https://social-dev-platform-client.vercel.app/",
    githubUrl: "https://github.com/Siam-web-dev/social-dev-platform-server",
    image: "/images/projects/social-dev-platform.png",
    featured: true,
    status: "Live",
    highlights: [
      "Full CRUD operations for community & volunteer events",
      "Dedicated Express.js REST API server with JWT-protected routes",
      "Create events, join activities, and track joined events",
    ],
    purpose:
      "Organizing local social development and volunteer drives often relies on scattered social media posts without clear participation tracking. This platform provides a centralized, authenticated space where organizers can publish events and community members can discover, join, and manage their activities.",
    features: [
      {
        title: "Event Creation & CRUD",
        description:
          "Organizers can create, update, and manage social development events backed by MongoDB.",
      },
      {
        title: "Activity Discovery & Joining",
        description:
          "Community members can browse upcoming initiatives, join activities, and track their joined events.",
      },
      {
        title: "Dedicated Express.js Server",
        description:
          "RESTful backend server handling data validation, business logic, and database queries.",
      },
      {
        title: "JWT Protected Routes",
        description:
          "Authenticated API endpoints using JSON Web Tokens to keep user actions and event data secure.",
      },
    ],
    challenges: [
      "Securing backend CRUD endpoints with JWT authentication and authorization checks.",
      "Synchronizing client-side event participation state with MongoDB updates.",
      "Structuring a clean separation between the Next.js client and Express.js backend server.",
    ],
    learnings: [
      "Building protected REST APIs using Express.js, Node.js, and JWT.",
      "Modeling event and participant documents effectively in MongoDB.",
      "Deploying and connecting decoupled frontend and backend services.",
    ],
  },
  {
    id: "3",
    slug: "fit-log",
    title: "Fit Log",
    shortDescription:
      "A workout and fitness web application designed to help users explore workouts and organize their fitness routine.",
    description:
      "Fit Log is a fitness-focused web project featuring a workout library and workout planning experience. It demonstrates my ability to build structured interfaces and work with modern web technologies.",
    category: "Fitness Web App",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "REST API",
    ],
    liveUrl: "https://fit-log-nine-psi.vercel.app/",
    githubUrl: "",
    image: "/images/projects/fit-log.png",
    featured: true,
    status: "Live",
    highlights: [
      "Workout-focused user interface",
      "Workout library and planning experience",
      "Responsive web layout",
    ],
    purpose:
      "Staying consistent with workouts often becomes frustrating when exercise routines are scattered across disparate notes and complicated apps. Fit Log was developed to provide a focused, clutter-free space where gym-goers and fitness enthusiasts can browse structured workout libraries and organize their routines efficiently.",
    features: [
      {
        title: "Workout Library",
        description: "Comprehensive exercise catalog with targeted muscle group categorization and detailed instructions.",
      },
      {
        title: "Daily Workout Planner",
        description: "Interactive scheduling tools allowing users to organize targeted workouts by day and split.",
      },
      {
        title: "Mobile-First Design",
        description: "Optimized for fast, one-handed smartphone use directly on the gym floor.",
      },
      {
        title: "REST API Integration",
        description: "Connected to structured endpoints to dynamically fetch and display updated fitness information.",
      },
    ],
    challenges: [
      "Structuring exercise routine data efficiently for intuitive client-side browsing and category filtering.",
      "Designing responsive card grids that remain legible and touch-friendly on small mobile viewports during workout sessions.",
      "Handling asynchronous REST API responses cleanly with graceful loading and fallback states.",
    ],
    learnings: [
      "Implementing reusable component architecture with Next.js App Router and Tailwind CSS.",
      "Creating seamless user interactions for filtering and navigating workout categories without page reloads.",
      "Optimizing web performance and cumulative layout shifts for media-rich fitness cards.",
    ],
  },
  {
    id: "4",
    slug: "fresh-mart",
    title: "Fresh Mart",
    shortDescription:
      "A fresh grocery shopping website focused on presenting products through a clean shopping interface.",
    description:
      "Fresh Mart is a grocery-related web project built to present products in an organized and user-friendly interface. The project can be showcased as an example of my frontend development and responsive UI work.",
    category: "E-commerce",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    liveUrl: "https://siam-web-dev.github.io/fresh_mart/",
    githubUrl: "https://github.com/siam-web-dev/fresh_mart",
    image: "/images/projects/fresh-mart.png",
    featured: false,
    status: "Live",
    highlights: [
      "Grocery shopping interface",
      "Product presentation",
      "Responsive design",
    ],
    purpose:
      "Online grocery and retail shopping requires instant clarity, visual appeal, and predictable navigation. Fresh Mart was crafted to demonstrate strong foundational web fundamentals — building a fast, accessible, and delightful storefront from the ground up using semantic HTML5, modern CSS layouts, and vanilla JavaScript.",
    features: [
      {
        title: "Curated Storefront",
        description: "Clean product grid presenting farm-fresh items, prices, and unit descriptions with high visual appeal.",
      },
      {
        title: "Responsive Grid System",
        description: "Handcrafted CSS Grid and Flexbox layouts adapting gracefully from phones to ultra-wide displays.",
      },
      {
        title: "Interactive Filtering",
        description: "Vanilla JavaScript-driven item discovery and category switching with snappy response times.",
      },
      {
        title: "Accessible Markup",
        description: "Structured semantic HTML elements with keyboard-friendly tab order and descriptive alt attributes.",
      },
    ],
    challenges: [
      "Crafting custom responsive layouts using pure CSS flexbox and grid without utility frameworks or CSS libraries.",
      "Implementing dynamic client-side filtering and item discovery using vanilla JavaScript DOM manipulation.",
      "Ensuring consistent cross-browser typography and card alignment across varied screen resolutions.",
    ],
    learnings: [
      "Solidified foundational DOM scripting and event-driven JavaScript programming.",
      "Strengthened semantic HTML5 accessibility and mobile-first CSS architecture.",
      "Deploying and managing static web applications via GitHub Pages with automated branches.",
    ],
  },
  {
    id: "5",
    slug: "devstack",
    title: "DevStack",
    shortDescription:
      "A developer-focused web project showcasing technology-related content in a structured interface.",
    description:
      "DevStack is a web project in my development portfolio. Use this page to present its actual purpose, key features, implementation decisions, and the technical skills demonstrated by the project.",
    category: "Web Application",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
    ],
    liveUrl: "https://dev-stack-ashy-one.vercel.app/",
    githubUrl: "",
    image: "/images/projects/devstack.png",
    featured: false,
    status: "Live",
    highlights: [
      "Technology-focused interface",
      "Component-based UI structure",
      "Project presentation",
    ],
    purpose:
      "As developer ecosystems expand, developers spend countless hours bookmarking and sifting through documentation across fragmented sources. DevStack was built as a dedicated developer directory and stack organizer, providing a high-contrast dark dashboard that surfaces essential tech stacks, tools, and specifications in one place.",
    features: [
      {
        title: "Developer Dark UI",
        description: "Carefully calibrated dark theme with cyan and violet accents tailored for code-centric workflows.",
      },
      {
        title: "Modular Component Architecture",
        description: "Engineered with composable React components, separation of concerns, and clean props drilling.",
      },
      {
        title: "Interactive Tech Explorer",
        description: "Real-time client filtering by technology stack, tooling type, and developer preference.",
      },
      {
        title: "Performance & Micro-Interactions",
        description: "Subtle hover transitions, bordered cards, and glowing indicators without layout thrashing.",
      },
    ],
    challenges: [
      "Designing a cohesive dark aesthetic tailored specifically for developer-facing tools without visual fatigue.",
      "Breaking down complex views into modular, reusable React functional components with clean state boundaries.",
      "Managing UI state effectively across interactive tabs and technology filters.",
    ],
    learnings: [
      "Advanced utility-first styling patterns using modern Tailwind CSS and custom tokens.",
      "Component composition and props management in React single-page applications.",
      "Polishing user experience with smooth hover transitions, card glows, and micro-interactions.",
    ],
  },
];

export function getAllProjects() {
  return projectsData;
}

export function getFeaturedProjects() {
  return projectsData.filter((p) => p.featured);
}

export function getProjectBySlug(slug) {
  return projectsData.find((p) => p.slug === slug);
}

export function getProjectSlugs() {
  return projectsData.map((p) => ({ slug: p.slug }));
}

export function getAdjacentProjects(currentSlug) {
  const index = projectsData.findIndex((p) => p.slug === currentSlug);
  if (index === -1) return { prev: null, next: null };
  const prev = index > 0 ? projectsData[index - 1] : null;
  const next = index < projectsData.length - 1 ? projectsData[index + 1] : null;
  return { prev, next };
}
