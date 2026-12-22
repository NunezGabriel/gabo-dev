// Single source of truth for portfolio content, mirrored from the CV.
// Every user-facing string lives here in both languages.

export type Lang = "en" | "es";

export const socials = {
  github: "https://github.com/NunezGabriel",
  linkedin: "https://www.linkedin.com/in/gabriel-nu%C3%B1ez-arenas/",
  x: "https://x.com/gabrielnunez_23",
  instagram: "https://www.instagram.com/gabri3l_nun3z/",
  email: "mailto:gabriel.nunez.arenas@gmail.com",
};

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Project {
  name: string;
  group: "personal" | "client" | "community";
  context: string;
  description: string;
  stack: string[];
  video?: string;
  image?: string;
  href?: string;
  /** Shown in the home page’s “A few things I’ve made”, in array order. */
  featured?: boolean;
}

export interface Education {
  institution: string;
  program: string;
  period: string;
  location: string;
}

export interface Dictionary {
  profile: {
    name: string;
    shortName: string;
    role: string;
    location: string;
    email: string;
    summary: string;
    bio: string[];
    currently: string;
    community: string;
  };
  nav: {
    home: string;
    work: string;
    about: string;
    elsewhere: string;
    subs: Record<string, { id: string; label: string }[]>;
  };
  hero: {
    viewWork: string;
    getInTouch: string;
    currentlyLabel: string;
  };
  strip: { kicker: string };
  services: {
    intro: string;
    kicker: string;
    title: string;
    items: { index: string; title: string; description: string }[];
  };
  featured: { kicker: string; title: string; viewAll: string };
  experienceSection: { kicker: string; title: string; fullPath: string };
  contact: { kicker: string; title: string; blurb: string };
  footer: { message: string; version: string; updated: string };
  workPage: {
    kicker: string;
    title: string;
    intro: string;
    personalKicker: string;
    clientKicker: string;
  };
  aboutPage: {
    kicker: string;
    title: string;
    communityBadge: {
      roleLabel: string;
      role: string;
      chapter: string;
      organization: string;
      description: string;
    };
    factLabels: {
      location: string;
      currently: string;
      community: string;
      languages: string;
    };
    careerKicker: string;
    careerTitle: string;
    eduKicker: string;
    eduTitle: string;
    certificationsTitle: string;
    languagesTitle: string;
    beyondKicker: string;
    beyondTitle: string;
    beyond: { index: string; title: string; description: string }[];
    contactKicker: string;
    contactTitle: string;
    github: { subtitle: string; alt: string; caption: string; scrollHint: string; less: string; more: string; unavailable: string };
  };
  experience: Experience[];
  projects: Project[];
  education: Education[];
  certifications: { name: string; issuer: string }[];
  languages: { name: string; level: string }[];
}

const certifications = [
  { name: "React — The Complete Guide (Hooks, MERN)", issuer: "Udemy" },
  {
    name: "Node.js, Express, MongoDB & More: The Complete Bootcamp",
    issuer: "Udemy",
  },
  { name: "HTML y CSS — Curso completo de desarrollo web", issuer: "Platzi" },
];

const en: Dictionary = {
  profile: {
    name: "Gabriel Nuñez Arenas",
    shortName: "Gabriel Nuñez",
    role: "Full Stack Developer",
    location: "Arequipa, Perú",
    email: "gabriel.nunez.arenas@gmail.com",
    summary: "Full stack developer with a focus on backend and a growing interest in data. I like understanding how things work, solving problems with others, and sharing what I learn.",
    bio: [
      "I’m Gabriel, a full stack developer from Arequipa, Perú. On the backend I work mainly with Java and Spring Boot, and also with Django, Express, NestJS and Ruby. On the frontend I build with React, Next.js and Angular, so I can take an application from the database to the interface.",
      "Backend is where I go deepest. Alongside that work, I’m learning Data Engineering: exploring and cleaning data with Python and pandas, using Jupyter and Conda. It’s a transition I’m building on top of my experience with SQL and APIs.",
    ],
    currently: "Full stack development · learning Data Engineering",
    community: "Organizer @ GDG Arequipa",
  },
  nav: {
    home: "Home",
    work: "Work",
    about: "About",
    elsewhere: "Elsewhere",
    subs: {
      "/": [
        { id: "what-i-do", label: "What I do" },
        { id: "selected-work", label: "Selected work" },
        { id: "experience", label: "Experience" },
        { id: "contact", label: "Contact" },
      ],
      "/work": [
        { id: "client-work", label: "Collaborations" },
        { id: "personal", label: "Personal" },
      ],
      "/about": [
        { id: "career", label: "Career" },
        { id: "education", label: "Education" },
        { id: "beyond", label: "Beyond the code" },
        { id: "contact", label: "Contact" },
      ],
    },
  },
  hero: {
    viewWork: "View work",
    getInTouch: "Get in touch",
    currentlyLabel: "Currently",
  },
  strip: { kicker: "The stack I work with" },
  services: {
    "kicker": "Skills",
    "title": "My development stack.",
    "intro": "Backend is my main focus. These are the tools and approaches I work with across an application.",
    "items": [
      {
        "index": "01",
        "title": "Backend",
        "description": "Spring Boot is my main framework. I also build APIs, business logic and integrations with Django, Express and Ruby."
      },
      {
        "index": "02",
        "title": "Frontend",
        "description": "Interfaces with React, Next.js and Angular, connected to the services behind them."
      },
      {
        "index": "03",
        "title": "Architecture & design",
        "description": "Separating responsibilities, structuring business logic and keeping persistence behind clear boundaries."
      },
      {
        "index": "04",
        "title": "Databases",
        "description": "Relational modeling, SQL queries, document databases and caching."
      },
      {
        "index": "05",
        "title": "Development & deployment",
        "description": "From local environments and version control to containers, Linux servers and cloud platforms."
      },
      {
        "index": "06",
        "title": "Moving into Data Engineering",
        "description": "Building on my backend experience with Python, pandas, Jupyter and Conda."
      }
    ]
  },
  featured: {
    kicker: "02 — Selected work",
    title: "Things I’ve built recently.",
    viewAll: "View all projects",
  },
  experienceSection: {
    kicker: "03 — Experience",
    title: "Where I’ve worked.",
    fullPath: "Full career path",
  },
  contact: {
    kicker: "04 — Contact",
    title: "Let’s build something together.",
    blurb:
      "Have a project in mind, an application to build or a problem to solve? Tell me a little about it.",
  },
  footer: {
    message: "Let’s build something together.",
    version: "Portfolio v3.0.0",
    updated: "Last updated — December 2026",
  },
  workPage: {
    kicker: "Work — Index",
    title: "Projects & client work.",
    intro:
      "A selection of what I’ve built and contributed to — from personal products and community tools to production systems shipped for clients.",
    clientKicker: "01 — Clients & collaborations",
    personalKicker: "02 — Personal projects",
  },
  aboutPage: {
    kicker: "01 — About",
    title: "About me.",
    communityBadge: {
      roleLabel: "Role",
      role: "Organizer",
      chapter: "GDG Arequipa",
      organization: "Google Developer Groups",
      description: "I organize events for Arequipa’s developer community.",
    },
    factLabels: {
      location: "Location",
      currently: "Currently",
      community: "Community",
      languages: "Languages",
    },
    careerKicker: "02 — Career path",
    careerTitle: "Experience.",
    eduKicker: "03 — Education",
    eduTitle: "Where I learned.",
    certificationsTitle: "Certifications",
    languagesTitle: "Languages",
    beyondKicker: "Interests",
    beyondTitle: "Beyond the code.",
    contactKicker: "Contact",
    contactTitle: "Let’s connect.",
    github: {
      subtitle: "Contributions over the past year",
      alt: "3D chart of NunezGabriel’s GitHub contributions, from the profile README",
      caption: "Commits, pull requests and other contributions.",
      scrollHint: "Scroll sideways to explore the chart.",
      less: "Less",
      more: "More",
      unavailable: "See my activity on GitHub",
    },
    beyond: [
      {
        index: "01",
        title: "Pets",
        description:
          "I share my life with 7 Schnauzers — a big part of my daily routine and inspiration.",
      },
      {
        index: "02",
        title: "Music",
        description:
          "I play piano and guitar, exploring creativity beyond the screen.",
      },
      {
        index: "03",
        title: "Community",
        description:
          "As a GDG Arequipa organizer I help run events that grow the local tech scene.",
      },
    ],
  },
  experience: [
    {
      company: "AM Digital",
      role: "AI & Full Stack Developer",
      period: "May 2026 — Aug 2026",
      location: "Arequipa, Perú",
      summary:
        "Software development and digital marketing agency building custom applications for diverse clients.",
      highlights: [
        "Built AI-powered WhatsApp bots for 4 companies, using OpenAI’s GPT-4.1 mini instead of scripted replies to handle customer service and appointment booking.",
        "Developed the CRM connected to the bots: a Kanban board that follows each contact through the sales process, and a calendar with the appointments booked by the bot.",
        "Worked across the stack depending on the project: Django, Java and NestJS on the backend, Next.js and Angular on the frontend.",
        "Set up CI/CD pipelines that run tests before the code is published, and deployed from GitHub to a VPS with Docker.",
        "Presented demos to clients, in person and over Google Meet, and led the sales: all 4 closed.",
        "Worked with an AI agent workflow using Claude Code and skills.",
      ],
      stack: ["GPT-4.1 mini", "NestJS", "Django", "Java", "Next.js", "Angular", "Docker", "CI/CD", "VPS", "Claude Code"],
    },
    {
      company: "MetalOps",
      role: "Full Stack Developer · Freelance",
      period: "Sep 2025 — Apr 2026",
      location: "Arequipa, Perú",
      summary:
        "Work-order management for a metalworking company in Arequipa, built as a team on a microservices architecture.",
      highlights: [
        "Built the backend for orders, tasks, machines, services and notifications with Django and PostgreSQL.",
        "Built the frontend with Next.js and TypeScript.",
        "Implemented the production flow: each order moves through flattening, laser engraving and painting, and every area marks its own task as done.",
        "Scheduled tasks around machine availability to give each order a delivery date, and notified the customer when it was finished.",
        "Collaborated on the Spring Boot authentication microservice and integrated it with the system by validating its JWT tokens in Django.",
      ],
      stack: ["Django", "Spring Boot", "PostgreSQL", "Next.js", "TypeScript", "Microservices"],
    },
    {
      company: "Ecytel S.A.C.",
      role: "Full Stack Developer · Contract",
      period: "Feb 2026 — Mar 2026",
      location: "Arequipa, Perú",
      summary:
        "Internal occupational health and safety platform for the employees of a telecom company: safety guides and tutorials they have to complete, assessments, compliance tracking and documents.",
      highlights: [
        "Built and deployed the complete backend — Node.js, Express and Prisma over PostgreSQL — with a layered architecture and 40+ REST endpoints.",
        "Implemented JWT authentication with differentiated roles, authorization middleware and bcrypt password management.",
        "Integrated Google Drive API for document storage and Resend for email notifications.",
        "Developed an examination system with automatic validation, temporary lockouts and random question generation.",
      ],
      stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "Next.js"],
    },
    {
      company: "Monasterio ERP",
      role: "Frontend Developer & Organizer",
      period: "Aug 2024 — Jan 2025",
      location: "Arequipa, Perú",
      summary:
        "Web application built with Tecsup for the Santa María Monastery, digitizing internal processes and institutional presence.",
      highlights: [
        "Contributed to the design and development of web components, creating UI views in Figma.",
        "Developed scalable, reusable frontend components in TypeScript, ensuring type safety and visual consistency.",
        "Helped coordinate the UI and frontend teams during the early stages of development.",
      ],
      stack: ["TypeScript", "React", "Figma"],
    },
    {
      company: "PoketVet",
      role: "Junior Frontend Developer",
      period: "Oct 2023 — Jan 2024",
      location: "Lima, Perú",
      summary:
        "Web application for a veterinary clinic with patient management and an equipment-purchasing logistics module.",
      highlights: [
        "Programmed reusable, modular components with Vue.js to improve development efficiency and scalability.",
        "Focused on performance optimization and accessibility, improving the end-user experience.",
        "Created and integrated backend endpoints against API services built in Express.",
      ],
      stack: ["Vue.js", "Express", "REST API"],
    },
  ],
  projects: [
    {
      name: "MetalOps",
      group: "client",
      context: "Metalworking company · 2025–2026",
      description:
        "Work-order management for a metalworking company. Each order moves through flattening, laser engraving and painting, and tasks are scheduled around machine availability to give the customer a delivery date.",
      stack: [
        "Next.js",
        "TypeScript",
        "Django",
        "Spring Boot",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      video: "/MetalOps/VideoMetalOps.mp4",
    },
    {
      name: "Keynest",
      group: "personal",
      context: "Real estate platform",
      description:
        "Application for searching and listing real estate sales, with a clean browsing experience over a REST API.",
      stack: ["Next.js", "Laravel", "REST API", "Tailwind CSS"],
      // Add this project’s own image or video when available.
    },
    {
      name: "Helpy",
      group: "personal",
      context: "Student project platform · MVP, on hold",
      description:
        "Platform where Tecsup students post a project idea and the profiles they need, others apply, and the author reviews and accepts them. I built most of it, from the frontend to the microservices.",
      stack: ["Next.js", "Express", "Spring Boot", "Microservices"],
      // Add this project’s own image or video when available.
    },
    {
      name: "BingoGDG",
      group: "community",
      context: "GDG Arequipa · Community app",
      description:
        "Web app used across every GDG Arequipa event, not just one. Attendees complete missions — like asking a speaker a question — and an organizer scans their QR code to validate each one, so they can redeem rewards. It also includes a networking bingo.",
      stack: ["Next.js", "Express", "Prisma", "PostgreSQL", "Tailwind CSS"],
      video: "/BingoGDG/preview.mp4",
      featured: true,
    },
    {
      name: "WhatsApp CRM Bots",
      group: "client",
      context: "AM Digital · 2026",
      description:
        "AI-powered WhatsApp bots for customer service and appointment booking, built for 4 companies with OpenAI’s GPT-4.1 mini. They connect to a CRM with a Kanban board to follow each lead and a calendar with the booked appointments.",
      stack: ["GPT-4.1 mini", "NestJS", "Next.js", "Docker", "VPS"],
      video: "/WhatsAppCRM/preview.mp4",
      featured: true,
    },
    {
      name: "OHS Management System",
      group: "client",
      context: "Ecytel S.A.C. · 2026",
      description:
        "Internal platform where a telecom company’s employees follow safety guides and tutorials and take assessments that are graded automatically. It also covers compliance tracking and safety documents.",
      stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "Next.js"],
      // Add this project’s own image or video when available.
    },
    {
      name: "Monasterio ERP",
      group: "client",
      context: "Tecsup × Santa María Monastery · 2024",
      description:
        "Institutional ERP digitizing internal operations and organizational presence, built collaboratively with Tecsup.",
      stack: ["TypeScript", "React", "Figma"],
      // Add this project’s own image or video when available.
    },
    {
      name: "PoketVet",
      group: "client",
      context: "Veterinary clinic · 2023",
      description:
        "Patient management platform with a logistics module for equipment purchasing.",
      stack: ["Vue.js", "Express"],
      // Add this project’s own image or video when available.
    },
  ],
  education: [
    {
      institution: "Tecsup",
      program: "Software Design and Development",
      period: "2023 — 2026",
      location: "Arequipa, Perú",
    },
    {
      institution: "Codeable",
      program:
        "Intensive full-stack web development program · full-time, 8 months",
      period: "2023",
      location: "Lima, Perú",
    },
    {
      institution: "Universidad Católica San Pablo",
      program: "Computer Science · first two years",
      period: "2021 — 2023",
      location: "Arequipa, Perú",
    },
  ],
  certifications,
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B1" },
    { name: "French", level: "Beginner · currently learning" },
  ],
};

const es: Dictionary = {
  profile: {
    name: "Gabriel Nuñez Arenas",
    shortName: "Gabriel Nuñez",
    role: "Desarrollador Full Stack",
    location: "Arequipa, Perú",
    email: "gabriel.nunez.arenas@gmail.com",
    summary: "Desarrollador full stack con foco en backend y un interés creciente por los datos. Me gusta entender cómo funcionan las cosas, resolver problemas en equipo y compartir lo que aprendo.",
    bio: [
      "Soy Gabriel, desarrollador full stack de Arequipa, Perú. En el backend trabajo principalmente con Java y Spring Boot, y también con Django, Express, NestJS y Ruby. En el frontend uso React, Next.js y Angular, así que puedo llevar una aplicación desde la base de datos hasta la interfaz.",
      "El backend es donde más profundizo. En paralelo estoy aprendiendo Data Engineering: exploro y limpio datos con Python y pandas, usando Jupyter y Conda. Es una transición que estoy construyendo a partir de mi experiencia con SQL y APIs.",
    ],
    currently: "Desarrollo full stack · aprendiendo Data Engineering",
    community: "Organizador @ GDG Arequipa",
  },
  nav: {
    home: "Inicio",
    work: "Proyectos",
    about: "Sobre mí",
    elsewhere: "En otros lados",
    subs: {
      "/": [
        { id: "what-i-do", label: "Qué hago" },
        { id: "selected-work", label: "Trabajo seleccionado" },
        { id: "experience", label: "Experiencia" },
        { id: "contact", label: "Contacto" },
      ],
      "/work": [
        { id: "client-work", label: "Colaboraciones" },
        { id: "personal", label: "Personal" },
      ],
      "/about": [
        { id: "career", label: "Trayectoria" },
        { id: "education", label: "Educación" },
        { id: "beyond", label: "Más allá del código" },
        { id: "contact", label: "Contacto" },
      ],
    },
  },
  hero: {
    viewWork: "Ver proyectos",
    getInTouch: "Escríbeme",
    currentlyLabel: "Actualmente",
  },
  strip: { kicker: "El stack con el que trabajo" },
  services: {
    "kicker": "Habilidades",
    "title": "Mi stack de desarrollo.",
    "intro": "Mi foco es el backend. Estas son las herramientas y enfoques con los que trabajo a lo largo de una aplicación.",
    "items": [
      {
        "index": "01",
        "title": "Backend",
        "description": "Spring Boot es mi framework principal. También construyo APIs, lógica de negocio e integraciones con Django, Express y Ruby."
      },
      {
        "index": "02",
        "title": "Frontend",
        "description": "Interfaces con React, Next.js y Angular, conectadas a los servicios que las hacen funcionar."
      },
      {
        "index": "03",
        "title": "Arquitectura y diseño",
        "description": "Separar responsabilidades, organizar la lógica de negocio y mantener la persistencia detrás de límites claros."
      },
      {
        "index": "04",
        "title": "Bases de datos",
        "description": "Modelado relacional, consultas SQL, bases de datos de documentos y caché."
      },
      {
        "index": "05",
        "title": "Desarrollo y despliegue",
        "description": "Desde entornos locales y control de versiones hasta contenedores, servidores Linux y plataformas cloud."
      },
      {
        "index": "06",
        "title": "En camino a Data Engineering",
        "description": "Ampliando mi experiencia en backend con Python, pandas, Jupyter y Conda."
      }
    ]
  },
  featured: {
    kicker: "02 — Trabajo seleccionado",
    title: "Cosas que he construido recientemente.",
    viewAll: "Ver todos los proyectos",
  },
  experienceSection: {
    kicker: "03 — Experiencia",
    title: "Dónde he trabajado.",
    fullPath: "Trayectoria completa",
  },
  contact: {
    kicker: "04 — Contacto",
    title: "Construyamos algo juntos.",
    blurb:
      "¿Tienes un proyecto en mente, una aplicación por construir o un problema por resolver? Cuéntame un poco.",
  },
  footer: {
    message: "Construyamos algo juntos.",
    version: "Portfolio v3.0.0",
    updated: "Última actualización — Diciembre 2026",
  },
  workPage: {
    kicker: "Proyectos — Índice",
    title: "Proyectos y trabajo con clientes.",
    intro:
      "Una selección de lo que he construido y en lo que he contribuido — desde productos personales y herramientas para la comunidad hasta sistemas en producción para clientes.",
    clientKicker: "01 — Clientes y colaboraciones",
    personalKicker: "02 — Proyectos personales",
  },
  aboutPage: {
    kicker: "01 — Sobre mí",
    title: "Sobre mí.",
    communityBadge: {
      roleLabel: "Rol",
      role: "Organizador",
      chapter: "GDG Arequipa",
      organization: "Google Developer Groups",
      description: "Organizo eventos para la comunidad de desarrolladores de Arequipa.",
    },
    factLabels: {
      location: "Ubicación",
      currently: "Actualmente",
      community: "Comunidad",
      languages: "Idiomas",
    },
    careerKicker: "02 — Trayectoria",
    careerTitle: "Experiencia.",
    eduKicker: "03 — Educación",
    eduTitle: "Dónde aprendí.",
    certificationsTitle: "Certificaciones",
    languagesTitle: "Idiomas",
    beyondKicker: "Intereses",
    beyondTitle: "Más allá del código.",
    contactKicker: "Contacto",
    contactTitle: "Conectemos.",
    github: {
      subtitle: "Contribuciones del último año",
      alt: "Gráfico 3D de las contribuciones de NunezGabriel en GitHub, desde el README del perfil",
      caption: "Commits, pull requests y otras contribuciones.",
      scrollHint: "Desliza para explorar el gráfico.",
      less: "Menos",
      more: "Más",
      unavailable: "Ver mi actividad en GitHub",
    },
    beyond: [
      {
        index: "01",
        title: "Mascotas",
        description:
          "Comparto mi vida con 7 Schnauzers — gran parte de mi rutina diaria y de mi inspiración.",
      },
      {
        index: "02",
        title: "Música",
        description:
          "Toco piano y guitarra, explorando la creatividad más allá de la pantalla.",
      },
      {
        index: "03",
        title: "Comunidad",
        description:
          "Como organizador del GDG Arequipa ayudo a realizar eventos que hacen crecer la escena tech local.",
      },
    ],
  },
  experience: [
    {
      company: "AM Digital",
      role: "Desarrollador AI & Full Stack",
      period: "May 2026 — Ago 2026",
      location: "Arequipa, Perú",
      summary:
        "Agencia de desarrollo de software y marketing digital que construye aplicaciones a medida para diversos clientes.",
      highlights: [
        "Desarrollé bots de WhatsApp con IA para 4 empresas: usan GPT-4.1 mini de OpenAI, no respuestas programadas, para atender clientes y agendar citas.",
        "Desarrollé el CRM conectado a los bots: un tablero Kanban que sigue a cada contacto durante la venta y un calendario con las citas agendadas por el bot.",
        "Trabajé en todo el stack según el proyecto: Django, Java y NestJS en el backend, Next.js y Angular en el frontend.",
        "Configuré pipelines de CI/CD que ejecutan pruebas antes de publicar el código, y desplegué desde GitHub a una VPS con Docker.",
        "Presenté demos a los clientes, en persona y por Google Meet, y me encargué de la venta: las 4 se cerraron.",
        "Trabajé con un flujo de agentes de IA usando Claude Code y skills.",
      ],
      stack: ["GPT-4.1 mini", "NestJS", "Django", "Java", "Next.js", "Angular", "Docker", "CI/CD", "VPS", "Claude Code"],
    },
    {
      company: "MetalOps",
      role: "Desarrollador Full Stack · Freelance",
      period: "Sep 2025 — Abr 2026",
      location: "Arequipa, Perú",
      summary:
        "Gestión de órdenes de trabajo para una empresa metalmecánica de Arequipa, desarrollada en equipo con arquitectura de microservicios.",
      highlights: [
        "Desarrollé el backend de órdenes, tareas, máquinas, servicios y notificaciones con Django y PostgreSQL.",
        "Desarrollé el frontend con Next.js y TypeScript.",
        "Implementé el flujo de producción: cada orden pasa por aplanado, grabado láser y pintado, y cada zona marca su tarea como terminada.",
        "Programé las tareas según la disponibilidad de las máquinas para dar una fecha de entrega, con aviso al cliente al terminar.",
        "Colaboré en el microservicio de autenticación en Spring Boot y lo integré con el sistema, validando sus tokens JWT en Django.",
      ],
      stack: ["Django", "Spring Boot", "PostgreSQL", "Next.js", "TypeScript", "Microservicios"],
    },
    {
      company: "Ecytel S.A.C.",
      role: "Desarrollador Full Stack · Contrato",
      period: "Feb 2026 — Mar 2026",
      location: "Arequipa, Perú",
      summary:
        "Plataforma interna de Seguridad y Salud en el Trabajo para los empleados de una empresa de telecomunicaciones: guías y tutoriales de seguridad que deben completar, evaluaciones, seguimiento de cumplimiento y documentos.",
      highlights: [
        "Construí y desplegué el backend completo — Node.js, Express y Prisma sobre PostgreSQL — con arquitectura en capas y más de 40 endpoints REST.",
        "Implementé autenticación JWT con roles diferenciados, middleware de autorización y manejo de contraseñas con bcrypt.",
        "Integré la API de Google Drive para almacenamiento de documentos y Resend para notificaciones por correo.",
        "Desarrollé un sistema de exámenes con validación automática, bloqueos temporales y generación aleatoria de preguntas.",
      ],
      stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "Next.js"],
    },
    {
      company: "Monasterio ERP",
      role: "Desarrollador Frontend y Organizador",
      period: "Ago 2024 — Ene 2025",
      location: "Arequipa, Perú",
      summary:
        "Aplicación web construida con Tecsup para el Monasterio Santa María, digitalizando procesos internos y presencia institucional.",
      highlights: [
        "Contribuí al diseño y desarrollo de componentes web, creando vistas de UI en Figma.",
        "Desarrollé componentes frontend escalables y reutilizables en TypeScript, asegurando type safety y consistencia visual.",
        "Ayudé a coordinar los equipos de UI y frontend durante las primeras etapas del desarrollo.",
      ],
      stack: ["TypeScript", "React", "Figma"],
    },
    {
      company: "PoketVet",
      role: "Desarrollador Frontend Junior",
      period: "Oct 2023 — Ene 2024",
      location: "Lima, Perú",
      summary:
        "Aplicación web para una clínica veterinaria con gestión de pacientes y un módulo logístico de compra de equipos.",
      highlights: [
        "Programé componentes reutilizables y modulares con Vue.js para mejorar la eficiencia y escalabilidad del desarrollo.",
        "Me enfoqué en optimización de rendimiento y accesibilidad, mejorando la experiencia del usuario final.",
        "Creé e integré endpoints backend contra servicios API construidos en Express.",
      ],
      stack: ["Vue.js", "Express", "REST API"],
    },
  ],
  projects: [
    {
      name: "MetalOps",
      group: "client",
      context: "Empresa metalmecánica · 2025–2026",
      description:
        "Gestión de órdenes de trabajo para una empresa metalmecánica. Cada orden pasa por aplanado, grabado láser y pintado, y las tareas se programan según la disponibilidad de las máquinas para dar una fecha de entrega al cliente.",
      stack: [
        "Next.js",
        "TypeScript",
        "Django",
        "Spring Boot",
        "PostgreSQL",
        "Tailwind CSS",
      ],
      video: "/MetalOps/VideoMetalOps.mp4",
    },
    {
      name: "Keynest",
      group: "personal",
      context: "Plataforma inmobiliaria",
      description:
        "Aplicación para buscar y publicar ventas de inmuebles, con una experiencia de navegación limpia sobre una API REST.",
      stack: ["Next.js", "Laravel", "REST API", "Tailwind CSS"],
      // Add this project’s own image or video when available.
    },
    {
      name: "Helpy",
      group: "personal",
      context: "Plataforma de proyectos estudiantiles · MVP en pausa",
      description:
        "Plataforma donde estudiantes de Tecsup publican una idea de proyecto y los perfiles que buscan, otros postulan, y el autor los revisa y acepta. Desarrollé la mayor parte, desde el frontend hasta los microservicios.",
      stack: ["Next.js", "Express", "Spring Boot", "Microservicios"],
      // Add this project’s own image or video when available.
    },
    {
      name: "BingoGDG",
      group: "community",
      context: "GDG Arequipa · App de comunidad",
      description:
        "Aplicación web que se usa en todos los eventos de GDG Arequipa, no solo en uno. Los asistentes cumplen misiones —como hacerle una pregunta a un ponente— y un organizador escanea su código QR para validar cada una; así pueden canjear premios. También incluye un bingo de networking.",
      stack: ["Next.js", "Express", "Prisma", "PostgreSQL", "Tailwind CSS"],
      video: "/BingoGDG/preview.mp4",
      featured: true,
    },
    {
      name: "WhatsApp CRM Bots",
      group: "client",
      context: "AM Digital · 2026",
      description:
        "Bots de WhatsApp con IA para atención al cliente y agendamiento de citas, desarrollados para 4 empresas con GPT-4.1 mini de OpenAI. Se conectan a un CRM con un tablero Kanban para seguir a cada cliente potencial y un calendario con las citas agendadas.",
      stack: ["GPT-4.1 mini", "NestJS", "Next.js", "Docker", "VPS"],
      video: "/WhatsAppCRM/preview.mp4",
      featured: true,
    },
    {
      name: "Sistema de Gestión SST",
      group: "client",
      context: "Ecytel S.A.C. · 2026",
      description:
        "Plataforma interna donde los empleados de una empresa de telecomunicaciones ven guías y tutoriales de seguridad y rinden evaluaciones con corrección automática. También incluye seguimiento de cumplimiento y documentos de seguridad.",
      stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "Next.js"],
      // Add this project’s own image or video when available.
    },
    {
      name: "Monasterio ERP",
      group: "client",
      context: "Tecsup × Monasterio Santa María · 2024",
      description:
        "ERP institucional que digitaliza operaciones internas y presencia organizacional, construido en colaboración con Tecsup.",
      stack: ["TypeScript", "React", "Figma"],
      // Add this project’s own image or video when available.
    },
    {
      name: "PoketVet",
      group: "client",
      context: "Clínica veterinaria · 2023",
      description:
        "Plataforma de gestión de pacientes con un módulo logístico para compra de equipos.",
      stack: ["Vue.js", "Express"],
      // Add this project’s own image or video when available.
    },
  ],
  education: [
    {
      institution: "Tecsup",
      program: "Diseño y Desarrollo de Software",
      period: "2023 — 2026",
      location: "Arequipa, Perú",
    },
    {
      institution: "Codeable",
      program:
        "Programa intensivo de desarrollo web full-stack · tiempo completo, 8 meses",
      period: "2023",
      location: "Lima, Perú",
    },
    {
      institution: "Universidad Católica San Pablo",
      program: "Ciencias de la Computación · primeros dos años",
      period: "2021 — 2023",
      location: "Arequipa, Perú",
    },
  ],
  certifications,
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B1" },
    { name: "Francés", level: "Principiante · en aprendizaje" },
  ],
};

export const content: Record<Lang, Dictionary> = { en, es };
