export const initialData = {
  studio: {
    name: "NOVA",
    tagline: "DIGITAL & MEDIA",
    established: "2024",
    locations: "LONDON & TOKYO / AVAILABLE GLOBALLY",
    status: "ACCEPTING NEW CLIENTS FOR Q3/Q4",
    email: "hello@novastudio.agency",
    phone: "+44 (0) 20 7946 0920",
    copyright: "© 2024 NOVA STUDIO LTD. ALL RIGHTS RESERVED."
  },

  hero: {
    headline: "WE SOLVE\nPROBLEMS.\nTHEN WE BUILD\nTHE RIGHT\nTHING.",
    description: "We're an independent creative & engineering agency. We partner with ambitious brands — from high-growth startups to market leaders — to craft world-class software and cinematic digital media.",
    primaryCta: { text: "VIEW SELECTED WORK", link: "#work" },
    secondaryCta: { text: "OUR CAPABILITIES →", link: "/services" },
    ticker: ["CODE", "BRAND", "MEDIA", "CONTENT", "STRATEGY"],
    gallery: [
      {
        id: "hero-1",
        title: "Enterprise SaaS Interface",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        caption: "FINTECH PLATFORM ARCHITECTURE"
      },
      {
        id: "hero-2",
        title: "Mobile Commerce Experience",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
        caption: "HEADLESS COMMERCE APP"
      },
      {
        id: "hero-3",
        title: "Studio Media Production",
        image: "https://images.unsplash.com/photo-1579208575657-c595a053b977?auto=format&fit=crop&w=800&q=80",
        caption: "CINEMATIC MEDIA CREATION",
        tall: true
      }
    ]
  },

  philosophy: {
    marker: "01 / PHILOSOPHY",
    headline: "GOOD WORK STARTS WITH THE RIGHT QUESTION.",
    description: "Before we design a single screen or shoot a single frame, we dig into the business reality. Understanding what you actually need is what prevents expensive mistakes and creates work that lasts."
  },

  projects: [
    {
      id: "wealth-platform",
      index: "2024 / 01",
      category: "FINTECH / SAAS PLATFORM",
      title: "ENTERPRISE WEALTH MANAGEMENT PLATFORM",
      description: "Full product architecture, design system, and multi-tenant web application for a next-generation institutional asset management firm.",
      tags: ["REACT", "TYPESCRIPT", "TAILWIND", "SUPABASE", "WEBSOCKETS"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      client: "Aethel Asset Management",
      year: "2024",
      reverse: false
    },
    {
      id: "aura-luxury",
      index: "2024 / 02",
      category: "ECOMMERCE / MOBILE APP",
      title: "AURA LUXURY ESSENTIALS",
      description: "Complete brand identity, headless Shopify mobile experience, and content production yielding a 140% increase in checkout conversions.",
      tags: ["NEXT.JS", "SHOPIFY STOREFRONT", "MOTION", "FIGMA"],
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80",
      client: "Aura Essentials Paris",
      year: "2024",
      reverse: true
    },
    {
      id: "cinematic-film",
      index: "2023 / 03",
      category: "MEDIA & PRODUCTION",
      title: "BRAND IDENTITY & CINEMATIC FILM",
      description: "Global brand campaign video, social video assets, and product photography library for an architectural lifestyle studio.",
      tags: ["DIRECTION", "CINEMATOGRAPHY", "COLOR GRADING", "SOUND DESIGN"],
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
      client: "Kanso Spatial Studio",
      year: "2023",
      reverse: false
    }
  ],

  manifesto: {
    headline: "WE DON'T\nSTART WITH\nCODE.",
    description: "Or with pretty mockups. We start with business reality, customer friction points, and measurable commercial goals.",
    principles: [
      {
        title: "CRITICAL THINKING FIRST",
        description: "We pressure-test core assumptions before allocating capital to engineering. You only build what creates verified commercial leverage."
      },
      {
        title: "ENGINEERED FOR VELOCITY",
        description: "Zero bloated codebases. We build modular, well-typed architectures with design systems that compound engineering speed sprint after sprint."
      },
      {
        title: "CINEMATIC VISUALS",
        description: "Products that look average get treated as commodities. We create world-class imagery and fluid motion that command premium market positioning."
      },
      {
        title: "RELENTLESS FOCUS ON RESULTS",
        description: "We celebrate conversions, retention, and performance benchmarks — not the sheer quantity of tickets closed."
      }
    ]
  },

  process: {
    marker: "02 / PROCESS",
    title: "HOW WE WORK",
    description: "A proven, transparent delivery framework honed across 40+ successful enterprise and startup launches.",
    steps: [
      {
        number: "01",
        title: "UNDERSTAND",
        description: "Deep immersion into your product, market dynamics, technical debt, and business goals before proposing solutions."
      },
      {
        number: "02",
        title: "PLAN",
        description: "Strategic roadmap, architecture specifications, interactive wireframes, and fixed-scope delivery milestones."
      },
      {
        number: "03",
        title: "BUILD",
        description: "Rapid bi-weekly sprints, clean modular code, automated CI/CD testing, and transparent weekly staging demos."
      },
      {
        number: "04",
        title: "DELIVER",
        description: "Thorough security QA, performance auditing, seamless production cutover, and comprehensive telemetry."
      }
    ]
  },

  services: [
    {
      id: "digital-products",
      number: "01",
      title: "DIGITAL PRODUCTS",
      summary: "WEB APPLICATIONS, MOBILE APPS, ENTERPRISE DASHBOARDS, SAAS PLATFORMS",
      description: "We architect, design, and engineer robust digital products from scratch or modernize existing platforms for scale.",
      deliverables: ["Full-Stack Web Apps", "React / Next.js / Vite", "Mobile App Development", "Enterprise Dashboards", "REST & GraphQL APIs", "Microservices Architecture"]
    },
    {
      id: "design-branding",
      number: "02",
      title: "DESIGN & BRANDING",
      summary: "UI/UX DESIGN SYSTEMS, BRAND IDENTITY, INTERACTIVE PROTOTYPES",
      description: "Cohesive brand identities and high-precision design systems built in Figma to align engineering and marketing.",
      deliverables: ["Design Systems", "UI/UX Architecture", "Interactive Prototyping", "Brand Identity & Guidelines", "User Research & Testing"]
    },
    {
      id: "media-production",
      number: "03",
      title: "MEDIA PRODUCTION",
      summary: "CINEMATIC BRAND FILMS, COMMERCIAL PHOTOGRAPHY, 3D MOTION",
      description: "In-house creative studio providing cinematic video assets, lifestyle photo libraries, and 3D visual campaigns.",
      deliverables: ["Commercial Video Production", "Product Photography", "3D Motion Design", "Sound Design & Scoring", "Social Media Campaigns"]
    },
    {
      id: "strategy-advisory",
      number: "04",
      title: "STRATEGY & ADVISORY",
      summary: "TECHNICAL AUDITS, PRODUCT DISCOVERY SPRINTS, CONVERSION OPTIMIZATION",
      description: "Senior advisory on cloud infrastructure, code quality, technical roadmap prioritization, and conversion funnels.",
      deliverables: ["Technical Architecture Audits", "Product Discovery Sprints", "Performance Optimization", "Security Review", "CTO Advisory"]
    }
  ],

  beyondSoftware: {
    title: "BEYOND SOFTWARE.",
    description: "Great products need compelling stories. Our in-house media team crafts visuals that elevate brands above competitors.",
    callout: "From high-end studio product shoots to documentary brand films, we produce visual assets that complement your digital platforms and captivate audiences.",
    images: {
      large: "https://images.unsplash.com/photo-1579208575657-c595a053b977?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
    }
  },

  team: [
    {
      id: "marcus",
      name: "MARCUS VANCE",
      role: "FOUNDER & EXECUTIVE CREATIVE DIRECTOR",
      title: "14+ years directing global brand systems and digital experiences.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
      featured: true
    },
    {
      id: "elena",
      name: "ELENA ROSTOVA",
      role: "CO-FOUNDER & CHIEF TECHNOLOGY OFFICER",
      title: "Ex-fintech systems lead, distributed systems architect.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      featured: true
    },
    {
      id: "julian",
      name: "JULIAN MEYER",
      role: "PRINCIPAL SOFTWARE ARCHITECT",
      title: "Full-stack React & cloud infrastructure specialist.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
      featured: false
    },
    {
      id: "maya",
      name: "MAYA LIN",
      role: "HEAD OF PRODUCT DESIGN",
      title: "Design system expert specializing in high-density SaaS interfaces.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
      featured: false
    },
    {
      id: "david",
      name: "DAVID CHEN",
      role: "DIRECTOR OF CINEMATOGRAPHY",
      title: "Commercial filmmaker and documentary cinematographer.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
      featured: false
    },
    {
      id: "sarah",
      name: "SARAH JENKINS",
      role: "3D & MOTION SPECIALIST",
      title: "Procedural 3D animation, interactive WebGL, and motion graphics.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      featured: false
    }
  ],

  metrics: {
    headline: "SMALL TEAM. BIG\nPROBLEMS.\nPRACTICAL\nSOLUTIONS.",
    description: "We keep our studio deliberately lean. No account managers playing telephone, no bloated corporate overhead. You work directly with senior practitioners who own the work from day one.",
    stats: [
      {
        value: "40+",
        label: "COMPLETED PROJECTS",
        detail: "99% client satisfaction across 5 continents"
      },
      {
        value: "12+",
        label: "INDUSTRY AWARDS",
        detail: "Awwwards, FWA, and Red Dot recognized design"
      },
      {
        value: "$50M+",
        label: "CLIENT VALUE GENERATED",
        detail: "Through scalable products built by Nova"
      },
      {
        value: "99.8%",
        label: "ON-TIME DELIVERY",
        detail: "Transparent bi-weekly sprint commitments"
      }
    ]
  },

  testimonials: [
    {
      id: "t1",
      quote: "Nova redefined our entire digital platform. The new architecture handled our 10x traffic spike on launch day without a single hitch, and checkout conversions jumped by 140%.",
      author: "SARAH THORNTON",
      title: "VP OF PRODUCT, HORIZON TECH"
    },
    {
      id: "t2",
      quote: "The rarest combination of elite software engineering and cinematic brand aesthetics. They don't just write clean code; they understand business leverage and commercial positioning.",
      author: "ALEXANDER BROOKS",
      title: "FOUNDER & MANAGING DIRECTOR, ARCANE CAPITAL"
    },
    {
      id: "t3",
      quote: "Working with Nova felt like having an elite internal SWAT team. Unmatched velocity, zero ego, and craftsmanship that surpassed our highest expectations.",
      author: "ELENA GOMEZ",
      title: "GLOBAL HEAD OF MARKETING, KINESIS MEDIA"
    }
  ],

  cta: {
    headline: "HAVE A\nPROBLEM\nWORTH\nSOLVING?",
    description: "Let's talk about where you are and where you want to be. No aggressive sales pitches, just an honest technical and creative conversation.",
    primaryCta: { text: "START A CONVERSATION", link: "/contact" },
    secondaryCta: { text: "EXPLORE CASE STUDIES →", link: "/projects" },
    email: "HELLO@NOVASTUDIO.AGENCY",
    actionNote: "AVERAGE RESPONSE TIME: UNDER 4 HOURS"
  }
};
