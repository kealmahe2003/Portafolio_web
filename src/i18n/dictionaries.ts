import type { Locale } from "./config";

const es = {
  meta: {
    title: "Kevin Alexander Marín — Desarrollador Full Stack",
    description:
      "Desarrollador Full Stack freelance y estudiante de último año de Ingeniería de Sistemas en la Universidad del Valle. Creé el POS de Crepes & Kaffee (+2.200 ventas) y hoy lidero un equipo de 4 en su segunda versión, en producción. Disponible para práctica o rol junior.",
  },
  nav: {
    projects: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    skipToContent: "Saltar al contenido",
    toggleTheme: "Cambiar tema claro/oscuro",
    language: "Idioma",
  },
  hero: {
    availability: "Disponible para práctica o rol junior · con aval de la universidad",
    title: "Desarrollador Full Stack",
    value:
      "Construyo software para resolver problemas reales, desde los requerimientos hasta producción.",
    viewProjects: "Ver proyectos",
    downloadCv: "Descargar CV",
    photoAlt: "Retrato de Kevin Alexander Marín",
    facts: {
      location: { label: "Ubicación", value: "Zarzal, Valle del Cauca, Colombia", detail: "" },
      studies: { label: "Estudios", value: "Ingeniería de Sistemas · Universidad del Valle", detail: "2021 – Actualidad" },
      experience: { label: "Experiencia", value: "Desarrollador Full Stack (Freelance) · Crepes & Kaffee", detail: "Sep. 2025 – Actualidad" },
    },
  },
  featured: {
    eyebrow: "Proyecto principal",
    metric: "+2.200 ventas registradas con la v1 · v2 en producción con despliegue continuo",
    readCase: "Leer caso de estudio",
  },
  projects: {
    title: "Otros proyectos",
    status: {
      production: "En producción",
      academic: "Académico",
    },
    demo: "Demo",
    repo: "Código",
    stack: "Stack",
    back: "Volver a proyectos",
    videos: {
      title: "Demo en video",
      note: "Grabado en un entorno de pruebas aislado, con datos de prueba. No se muestran datos reales del negocio ni de sus clientes.",
    },
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy estudiante de último año de Ingeniería de Sistemas en la Universidad del Valle (finalización prevista en 2027) y desarrollador Full Stack freelance. Creé solo la primera versión del POS de Crepes & Kaffee, que reemplazó las comandas en papel y registró más de 2.200 ventas. Hoy lidero técnicamente un equipo de 4 personas en la segunda versión, ya en producción: una aplicación multiusuario con React, TypeScript, NestJS y PostgreSQL, desplegada con Docker y GitHub Actions.",
      "He llevado el POS de punta a punta: levanté los requerimientos con los dueños, usuarios no técnicos que hoy lo usan a diario; definí la arquitectura, repartí el trabajo, revisé pull requests y doy soporte en producción. Aprendí NestJS y Docker para construir y desplegar la segunda versión. Trabajo con Claude Code configurado con instrucciones de proyecto y registros de decisiones de arquitectura (ADR), y reviso el código que genera antes de aceptarlo.",
      "Busco una práctica o un rol junior en TI donde aportar en desarrollo de software, aprender de un equipo profesional y seguir creciendo en despliegue e infraestructura.",
    ],
    languages: { label: "Idiomas", value: "Español (nativo) · Inglés (B1, lectura de documentación técnica)" },
  },
  skills: {
    title: "Stack tecnológico",
    groups: [
      { label: "Lenguajes", items: ["TypeScript", "JavaScript", "HTML", "CSS"] },
      { label: "Frontend", items: ["React", "Vite", "Next.js", "Tailwind CSS", "Zustand", "Recharts"] },
      {
        label: "Backend y datos",
        items: ["Node.js", "NestJS", "APIs REST", "Server-Sent Events", "Prisma ORM", "PostgreSQL"],
      },
      { label: "Arquitectura", items: ["Monolito modular", "Arquitectura en capas", "ADR"] },
      { label: "Pruebas", items: ["Vitest", "supertest", "Playwright"] },
      {
        label: "DevOps",
        items: ["Docker", "GitHub Actions (CI/CD)", "GHCR", "Caddy", "Despliegue en VPS", "Vercel"],
      },
      {
        label: "IA",
        items: ["Claude Code", "API de Gemini (chatbots)", "Agentes con CLAUDE.md, AGENTS.md y ADR"],
      },
      {
        label: "Herramientas y metodologías",
        items: ["Git", "GitHub", "Historias de usuario"],
      },
    ],
  },
  experience: {
    title: "Experiencia y formación",
    items: [
      {
        period: "Sep. 2025 – Actualidad",
        role: "Desarrollador Full Stack (Freelance)",
        place: "Crepes & Kaffee",
        detail:
          "Sistema POS de la cafetería. Creé solo la v1, que reemplazó las comandas en papel y registró más de 2.200 ventas; en la v2, ya en producción, soy líder técnico de un equipo de 4 personas.",
      },
      {
        period: "2021 – Previsto 2027",
        role: "Ingeniería de Sistemas",
        place: "Universidad del Valle, sede Tuluá",
        detail: "Último año, con aval de la universidad para realizar la práctica. Proyectos en equipo con Scrum, Jira y Git.",
      },
      { period: "2019 – 2020", role: "Técnico en Mantenimiento y Reparación de Equipos de Cómputo", place: "SENA", detail: "" },
    ],
  },
  contact: {
    title: "Contacto",
    body: "¿Tienes una práctica, un rol junior o un proyecto? Escríbeme.",
    availability:
      "Busco una práctica o un rol junior en TI en desarrollo de software. Cuento con aval de la universidad para realizar la práctica.",
    email: "Correo",
  },
  footer: {
    rights: "Kevin Alexander Marín",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: "Kevin Alexander Marín — Full Stack Developer",
    description:
      "Freelance Full Stack Developer and final-year Systems Engineering student at Universidad del Valle. I built the Crepes & Kaffee POS (2,200+ sales) and now lead a 4-person team on its second version, in production. Available for an internship or junior role.",
  },
  nav: {
    projects: "Projects",
    about: "About",
    contact: "Contact",
    skipToContent: "Skip to content",
    toggleTheme: "Toggle light/dark theme",
    language: "Language",
  },
  hero: {
    availability: "Available for an internship or junior role · internship approved by my university",
    title: "Full Stack Developer",
    value:
      "I build software that solves real-world problems, from requirements to production.",
    viewProjects: "View projects",
    downloadCv: "Download CV",
    photoAlt: "Portrait of Kevin Alexander Marín",
    facts: {
      location: { label: "Location", value: "Zarzal, Valle del Cauca, Colombia", detail: "" },
      studies: { label: "Education", value: "Systems Engineering · Universidad del Valle", detail: "2021 – Present" },
      experience: { label: "Experience", value: "Full Stack Developer (Freelance) · Crepes & Kaffee", detail: "Sep 2025 – Present" },
    },
  },
  featured: {
    eyebrow: "Featured project",
    metric: "2,200+ sales recorded with v1 · v2 in production with continuous deployment",
    readCase: "Read case study",
  },
  projects: {
    title: "More projects",
    status: {
      production: "In production",
      academic: "Academic",
    },
    demo: "Demo",
    repo: "Code",
    stack: "Stack",
    back: "Back to projects",
    videos: {
      title: "Video demo",
      note: "Recorded in an isolated test environment with test data. No real business or customer data is shown.",
    },
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm a final-year Systems Engineering student at Universidad del Valle (expected graduation 2027) and a freelance Full Stack Developer. I built the first version of the Crepes & Kaffee POS on my own: it replaced the paper order tickets and recorded more than 2,200 sales. Today I'm the technical lead of a 4-person team on the second version, already in production: a multi-user application with React, TypeScript, NestJS and PostgreSQL, deployed with Docker and GitHub Actions.",
      "I've taken the POS end to end: I gathered requirements from the owners, non-technical users who now use it every day; I defined the architecture, split the work, reviewed pull requests and support it in production. I learned NestJS and Docker to build and deploy the second version. I work with Claude Code set up with project instructions and architecture decision records (ADRs), and I review the code it generates before accepting it.",
      "I'm looking for an internship or a junior IT role where I can contribute to software development, learn from a professional team and keep growing in deployment and infrastructure.",
    ],
    languages: { label: "Languages", value: "Spanish (native) · English (B1, reading technical documentation)" },
  },
  skills: {
    title: "Tech stack",
    groups: [
      { label: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS"] },
      { label: "Frontend", items: ["React", "Vite", "Next.js", "Tailwind CSS", "Zustand", "Recharts"] },
      {
        label: "Backend & data",
        items: ["Node.js", "NestJS", "REST APIs", "Server-Sent Events", "Prisma ORM", "PostgreSQL"],
      },
      { label: "Architecture", items: ["Modular monolith", "Layered architecture", "ADRs"] },
      { label: "Testing", items: ["Vitest", "supertest", "Playwright"] },
      {
        label: "DevOps",
        items: ["Docker", "GitHub Actions (CI/CD)", "GHCR", "Caddy", "VPS deployment", "Vercel"],
      },
      {
        label: "AI",
        items: ["Claude Code", "Gemini API (chatbots)", "Agents set up with CLAUDE.md, AGENTS.md and ADRs"],
      },
      {
        label: "Tools & methodologies",
        items: ["Git", "GitHub", "User stories"],
      },
    ],
  },
  experience: {
    title: "Experience & education",
    items: [
      {
        period: "Sep 2025 – Present",
        role: "Full Stack Developer (Freelance)",
        place: "Crepes & Kaffee",
        detail:
          "The café's POS system. I built v1 on my own: it replaced the paper order tickets and recorded more than 2,200 sales. On v2, already in production, I'm the technical lead of a 4-person team.",
      },
      {
        period: "2021 – Expected 2027",
        role: "Systems Engineering",
        place: "Universidad del Valle, Tuluá campus",
        detail: "Final year, with university approval to do an internship. Team projects with Scrum, Jira and Git.",
      },
      { period: "2019 – 2020", role: "Computer Maintenance and Repair Technician", place: "SENA", detail: "" },
    ],
  },
  contact: {
    title: "Contact",
    body: "Have an internship, a junior role or a project? Get in touch.",
    availability:
      "I'm looking for an internship or a junior IT role in software development. My university has approved me to do an internship.",
    email: "Email",
  },
  footer: {
    rights: "Kevin Alexander Marín",
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export const getDictionary = (locale: Locale) => dictionaries[locale];
