import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/config";
import posCover from "../../public/images/projects/pos/crepes-kaffee.jpeg";

type Localized = Record<Locale, string>;

export type Project = {
  slug: string;
  name: string;
  status?: "production" | "academic";
  stack: string[];
  summary: Localized;
  /** Case study header and meta description; falls back to `summary`. */
  intro?: Localized;
  links?: { demo?: string; repo?: string };
  image?: { src: StaticImageData; alt: Localized };
  /** Demo videos (1920x1080 MP4 in public/videos). */
  videos?: { src: string; title: Localized; description: Localized }[];
  caseStudy?: { title: Localized; body?: Localized; items?: Localized[]; ordered?: boolean }[];
};

export const projects: Project[] = [
  {
    slug: "pos",
    name: "CyK POS",
    status: "production",
    stack: ["React 19", "TypeScript", "Vite", "NestJS", "Prisma", "PostgreSQL", "Docker", "Caddy", "GitHub Actions", "Vitest"],
    summary: {
      es: "Sistema POS en producción en una cafetería. Cada pedido es un único registro que va de la mesa a la cocina y a la caja. Empezó como un proyecto personal en JavaScript puro y hoy lo desarrollo con un equipo de 4 personas que lidero.",
      en: "POS system in production at a café. Each order is a single record that travels from the table to the kitchen and the register. It started as a personal project in plain JavaScript and today I build it with a 4-person team that I lead.",
    },
    intro: {
      es: "Sistema POS que reemplazó las comandas en papel de una cafetería con un registro único por pedido, desde la mesa hasta el cierre de caja.",
      en: "POS system that replaced a café's paper order tickets with a single record per order, from the table to closing the register.",
    },
    image: {
      src: posCover,
      alt: {
        es: "Kevin Alexander Marín frente al mural de Crepes & Kaffee",
        en: "Kevin Alexander Marín in front of the Crepes & Kaffee mural",
      },
    },
    videos: [
      {
        src: "/videos/pos-pedido-tiempo-real.mp4",
        title: { es: "Flujo de un pedido en tiempo real", en: "An order's flow in real time" },
        description: {
          es: "El flujo principal de un pedido, visto a la vez en un PC y en un teléfono: lo que se registra en un dispositivo aparece en el otro en tiempo real.",
          en: "The main flow of an order, shown on a PC and a phone at the same time: what is recorded on one device shows up on the other in real time.",
        },
      },
      {
        src: "/videos/pos-temas-reportes.mp4",
        title: { es: "Temas y reportes", en: "Themes and reports" },
        description: {
          es: "La personalización de la interfaz con temas y un recorrido por parte del módulo de reportes.",
          en: "Customizing the interface with themes, and a look at part of the reports module.",
        },
      },
    ],
    caseStudy: [
      {
        title: { es: "Contexto y problema", en: "Context and problem" },
        body: {
          es: "En Crepes & Kaffee el pedido no existía como un solo registro. Estaba repartido entre la comanda en papel, la memoria del mesero y la suma que hacía el cajero. Cada paso de una persona a otra era una copia que se podía perder o alterar. El cobro tampoco quedaba ligado al pedido ni a quien lo cobró, así que había comandas perdidas y cierres de caja que nadie podía explicar.",
          en: "At Crepes & Kaffee, an order didn't exist as a single record. It was spread across the paper ticket, the waiter's memory and the cashier's tally. Every handoff from one person to the next was a copy that could be lost or altered. Payments weren't tied to the order or to whoever took them either, so tickets went missing and register closings didn't add up, with no way to explain why.",
        },
      },
      {
        title: { es: "Mi rol", en: "My role" },
        body: {
          es: "Hice la v1 solo. En la v2 soy el líder técnico de un equipo de 4: definí la arquitectura, escribí los requisitos y los ADR, repartí las historias de usuario y revisé los PR. También desarrollé los módulos de pedidos, mesas, caja y cobro. Hice cerca del 70 % de los commits y me encargué de la infraestructura y del despliegue.",
          en: "I built v1 on my own. On v2 I'm the technical lead of a 4-person team: I defined the architecture, wrote the requirements and ADRs, assigned user stories and reviewed PRs. I also built the orders, tables, cash register and payments modules. I made about 70% of the commits and handled infrastructure and deployment.",
        },
      },
      {
        title: { es: "Requisitos", en: "Requirements" },
        body: {
          es: "Documenté 60 historias de usuario y 34 reglas de negocio, además de requisitos no funcionales de seguridad y concurrencia. El sistema cubre:",
          en: "I documented 60 user stories and 34 business rules, plus non-functional requirements for security and concurrency. The system covers:",
        },
        items: [
          { es: "turnos de caja: apertura, movimientos y cierre con cuadre;", en: "register shifts: opening, cash movements and closing with reconciliation;" },
          { es: "pedidos por mesa y para llevar;", en: "dine-in and takeaway orders;" },
          { es: "envío a cocina en tiempo real;", en: "real-time delivery of orders to the kitchen;" },
          { es: "cobro con varios medios de pago;", en: "payments with multiple payment methods;" },
          { es: "división de cuenta, que el negocio usa todos los días.", en: "bill splitting, which the business uses every day." },
        ],
      },
      {
        title: { es: "Evolución técnica", en: "Technical evolution" },
        items: [
          {
            es: "v1: HTML, CSS y JavaScript puro en un solo dispositivo, sin sincronización. Registró más de 2.200 ventas.",
            en: "v1: plain HTML, CSS and JavaScript on a single device, with no syncing. It recorded more than 2,200 sales.",
          },
          {
            es: "v2: reemplazó a la v1 en producción. Es una aplicación en línea y multiusuario con React y NestJS sobre PostgreSQL. Los meseros la usan desde sus celulares y la caja y la cocina desde equipos compartidos.",
            en: "v2: replaced v1 in production. It's an online, multi-user application built with React and NestJS on PostgreSQL. Waiters use it from their phones, and the register and kitchen from shared devices.",
          },
        ],
      },
      {
        title: { es: "Arquitectura de la v2", en: "v2 architecture" },
        items: [
          {
            es: "Monolito modular con 8 módulos: identity, business, catalog, tables, cash, orders, billing y reporting.",
            en: "Modular monolith with 8 modules: identity, business, catalog, tables, cash, orders, billing and reporting.",
          },
          {
            es: "Cuatro capas por módulo: interface, application, domain e infrastructure. El dominio no depende de NestJS, del ORM ni de HTTP.",
            en: "Four layers per module: interface, application, domain and infrastructure. The domain doesn't depend on NestJS, the ORM or HTTP.",
          },
          {
            es: "Límites comprobados por el lint: cada módulo solo importa lo que otro exporta en su index.ts y solo toca sus propias tablas. La web sigue la misma estructura.",
            en: "Boundaries enforced by the linter: each module only imports what another exports from its index.ts and only touches its own tables. The web app follows the same structure.",
          },
          {
            es: "Tiempo real con Server-Sent Events para que los pedidos lleguen a cocina sin recargar la página.",
            en: "Real time with Server-Sent Events, so orders reach the kitchen without reloading the page.",
          },
          {
            es: "Sesiones guardadas en el servidor en lugar de JWT, para poder cerrarlas al instante.",
            en: "Server-side sessions instead of JWT, so they can be revoked instantly.",
          },
        ],
      },
      {
        title: { es: "Decisiones de arquitectura", en: "Architecture decisions" },
        body: {
          es: "Registré 10 decisiones como ADR, cada una con su contexto y las alternativas que descarté. Tres que vale la pena contar:",
          en: "I recorded 10 decisions as ADRs, each with its context and the alternatives I ruled out. Three worth telling:",
        },
        ordered: true,
        items: [
          {
            es: "Monolito modular en lugar de microservicios. Para un equipo de 4 y un solo negocio, los microservicios solo añadían costo operativo. Los límites entre módulos los hace cumplir el lint, no la red.",
            en: "Modular monolith instead of microservices. For a team of 4 and a single business, microservices only added operational cost. Module boundaries are enforced by the linter, not the network.",
          },
          {
            es: "SSE en lugar de WebSockets. El flujo de datos va casi siempre del servidor al cliente, y SSE funciona sobre HTTP normal detrás del proxy.",
            en: "SSE instead of WebSockets. Data almost always flows from server to client, and SSE works over plain HTTP behind the proxy.",
          },
          {
            es: "Preparar el sistema para varias cafeterías sin afectar la que ya opera. El sistema se está adaptando para atender varias cafeterías si hace falta, con base y esquema compartidos y el contexto de cada cafetería en AsyncLocalStorage. La migración va en tres fases (expand → código → contract), cada una desplegable por separado, para que el negocio no deje de operar. Las migraciones solo avanzan: no se revierten.",
            en: "Preparing the system for multiple cafés without affecting the one already running. The system is being adapted to serve several cafés if needed, with a shared database and schema and each café's context in AsyncLocalStorage. The migration runs in three phases (expand → code → contract), each deployable on its own, so the business never stops operating. Migrations only move forward: they are never rolled back.",
          },
        ],
      },
      {
        title: { es: "Calidad", en: "Quality" },
        items: [
          {
            es: "73 archivos de pruebas con Vitest: unitarias del dominio (obligatorias para caja, cobro, división y reversión), pruebas de casos de uso con repositorios en memoria y pruebas de extremo a extremo con supertest contra PostgreSQL.",
            en: "73 test files with Vitest: domain unit tests (mandatory for the register, payments, bill splitting and reversals), use-case tests with in-memory repositories, and end-to-end tests with supertest against PostgreSQL.",
          },
          {
            es: "La CI corre lint, typecheck, pruebas y build de la API y de la web en cada PR.",
            en: "CI runs lint, typecheck, tests and builds for both the API and the web app on every PR.",
          },
          {
            es: "El dinero se maneja en pesos enteros y todo cálculo se hace en el servidor. Los cobros son idempotentes.",
            en: "Money is handled as whole pesos and every calculation happens on the server. Payments are idempotent.",
          },
        ],
      },
      {
        title: { es: "Infraestructura y despliegue", en: "Infrastructure and deployment" },
        items: [
          {
            es: "Contenedores Docker detrás de Caddy en el mismo dominio, con HTTPS automático de Let's Encrypt.",
            en: "Docker containers behind Caddy on the same domain, with automatic HTTPS from Let's Encrypt.",
          },
          {
            es: "Las imágenes se publican en GHCR y GitHub Actions despliega por SSH a un VPS con Ubuntu 24.04.",
            en: "Images are published to GHCR, and GitHub Actions deploys over SSH to a VPS running Ubuntu 24.04.",
          },
          {
            es: "Scripts de respaldo y restauración de la base de datos.",
            en: "Database backup and restore scripts.",
          },
        ],
      },
      {
        title: { es: "Resultados", en: "Results" },
        items: [
          {
            es: "La v2 está en producción y reemplazó a la v1. Cubre el ciclo completo: pedido, cocina, cobro, división de cuenta y cierre de caja. Cada cobro queda ligado a su pedido y a quien lo hizo.",
            en: "v2 is in production and replaced v1. It covers the full cycle: order, kitchen, payment, bill splitting and register closing. Every payment is tied to its order and to whoever took it.",
          },
          {
            es: "Cada cambio llega a producción por la CI y el despliegue continuo.",
            en: "Every change reaches production through CI and continuous deployment.",
          },
          {
            es: "La v1 registró más de 2.200 ventas antes de ser reemplazada.",
            en: "v1 recorded more than 2,200 sales before being replaced.",
          },
        ],
      },
      {
        title: { es: "Uso de IA", en: "Use of AI" },
        body: {
          es: "Usé Claude Code como asistente de desarrollo: para implementar con reglas del proyecto escritas en CLAUDE.md y agent.md, para revisar código y para auditar la interfaz con Playwright. Las decisiones de producto y de arquitectura, el reparto del trabajo y la revisión final fueron míos.",
          en: "I used Claude Code as a development assistant: to implement features following project rules written in CLAUDE.md and agent.md, to review code, and to audit the UI with Playwright. Product and architecture decisions, how work was split, and the final review were mine.",
        },
      },
    ],
  },
  {
    slug: "fincalc",
    name: "FinCalc — Ingeniería Económica",
    status: "academic",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Zustand", "Gemini API"],
    summary: {
      es: "App web educativa con calculadoras financieras, wiki de conceptos y asistente con IA. Proyecto en equipo de 10 personas en la Universidad del Valle: creé la primera versión y el despliegue, rediseñé la interfaz con tema claro/oscuro, conecté el chatbot a la versión actualizada de la API de Gemini y añadí la exportación a Excel.",
      en: "Educational web app with financial calculators, a concepts wiki and an AI assistant. A 10-person team project at Universidad del Valle: I built the first version and deployment, redesigned the UI with light/dark themes, connected the chatbot to the updated Gemini API, and added Excel export.",
    },
    links: {
      demo: "https://ing-economica-sistemas.vercel.app/",
      repo: "https://github.com/kealmahe2003/Proyecto-Ing-economica",
    },
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);

export const links = {
  email: "kealmahe@gmail.com",
  github: "https://github.com/kealmahe2003",
  linkedin: "https://linkedin.com/in/kevinmarin-fullstack-dev",
};
