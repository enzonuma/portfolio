/* ==========================================================================
   V5.0 CASE STUDIES BILINGUAL ENGINE (ES / EN)
   Synced via localStorage("portfolio_lang") with Home v4.6.
   Zero invented copy or metrics — faithful translations of Enzo's exact voice.
   ========================================================================== */

const COMMON = {
  es: {
    skipLink: "Saltar al caso de estudio",
    backHomeHeader: "volver al inicio",
    navCta: "café pa’ conversar",
    crumbProjectPre: "proyecto",
    specType: "Tipo",
    specAgency: "Agencia",
    specCompany: "Compañía",
    specYear: "Año",
    specScope: "Alcance",
    scopeEndToEnd: "End-to-End",
    specRole: "Mi rol",
    specFormat: "Formato",
    zoomHint: "Ampliar",
    railProcessTag: "/// PROCESO",
    railModulesTag: "/// MÓDULOS",
    protoLabel: "Prototipo:",
    protoDesktop: "Prototipo Desktop",
    protoMobile: "Prototipo Mobile",
    protoDesktopTip: "Prototipo Desktop ↗",
    protoMobileTip: "Prototipo Mobile ↗",
    protoDesktopAria: "Abrir prototipo Desktop en Figma",
    protoMobileAria: "Abrir prototipo Mobile en Figma",
    protoCloseTag: "/// PROTOTIPO INTERACTIVO",
    protoCloseLead: "¿Quieres recorrer el flujo completo en Figma?",
    statusDelivered: "End-to-End · Entregado a desarrollo",
    statusPreLive: "Módulos aprobados · Enviado a desarrollo (pre-live)",
    altafidMobileSwipe: "Módulos · desliza →",
    tabDesktop: "Desktop",
    tabMobile: "Mobile",
    tabUiKit: "UI Kit",
    tagVoice: "/// VOZ_REAL",
    tagQuestions: "/// PREGUNTAS_CLAVE",
    tagStoreChat: "/// CONVERSACIÓN_EN_TIENDA",
    tagPrinciple: "/// PRINCIPIO",
    tagInsight: "/// ENFOQUE",
    tagConclusion: "/// CONCLUSIÓN",
    tagDecision: "/// DESCARTE & VIABILIDAD",
    lightboxClose: "Cerrar",
    backHomeAll: "Volver a todos los proyectos",
    backHomeShort: "Volver a proyectos",
    crumbFooterPre: "café pa’",
    crumbFooterMain: "CONVERSAR",
    footerUp: "arriba",
    footerMonument: "Conversemos!",
    footerLead:
      "Si te gustó mi trabajo y/o perfil, cuéntame qué desafío tiene tu producto o equipo y veamos cómo resolverlo juntos.",
    sysContrastShort: "Contraste"
  },
  en: {
    skipLink: "Skip to case study",
    backHomeHeader: "back home",
    navCta: "coffee & chat",
    crumbProjectPre: "project",
    specType: "Type",
    specAgency: "Agency",
    specCompany: "Company",
    specYear: "Year",
    specScope: "Scope",
    scopeEndToEnd: "End-to-End",
    specRole: "My role",
    specFormat: "Format",
    zoomHint: "Zoom",
    railProcessTag: "/// PROCESS",
    railModulesTag: "/// MODULES",
    protoLabel: "Prototype:",
    protoDesktop: "Desktop Prototype",
    protoMobile: "Mobile Prototype",
    protoDesktopTip: "Desktop Prototype ↗",
    protoMobileTip: "Mobile Prototype ↗",
    protoDesktopAria: "Open Desktop prototype in Figma",
    protoMobileAria: "Open Mobile prototype in Figma",
    protoCloseTag: "/// INTERACTIVE PROTOTYPE",
    protoCloseLead: "Want to explore the full interactive flow in Figma?",
    statusDelivered: "End-to-End · Handed off to dev",
    statusPreLive: "Approved modules · Handed off to dev (pre-live)",
    altafidMobileSwipe: "Modules · swipe →",
    tabDesktop: "Desktop",
    tabMobile: "Mobile",
    tabUiKit: "UI Kit",
    tagVoice: "/// REAL_VOICE",
    tagQuestions: "/// KEY_QUESTIONS",
    tagStoreChat: "/// IN-STORE_DIALOGUE",
    tagPrinciple: "/// PRINCIPLE",
    tagInsight: "/// APPROACH",
    tagConclusion: "/// CONCLUSION",
    tagDecision: "/// TRADE-OFF & FEASIBILITY",
    lightboxClose: "Close",
    backHomeAll: "Back to all projects",
    backHomeShort: "Back to projects",
    crumbFooterPre: "coffee &",
    crumbFooterMain: "LET'S CHAT",
    footerUp: "top",
    footerMonument: "Let's talk!",
    footerLead:
      "If you liked my work or profile, tell me about the challenge your product or team is facing and let's solve it together.",
    sysContrastShort: "Contrast"
  }
};

const CASES = {
  "los-rios": {
    es: {
      pageTitle: "Los Rios Arquitectos — Caso de estudio | Enzo Núñez",
      crumbMain: "01 DE 04",
      typeVal: "Re-diseño Plataforma",
      role1: "Diseño UX/UI",
      role2: "Arquitectura de información",
      role3: "Diseño UI Kit",
      role4: "Testing",

      f1Title: "Contexto",
      f1Desc:
        "El diseño obsoleto y la arquitectura compleja impedían el objetivo dual: eficiencia para el usuario y clara invitación a la actualización de planes (Upgrade).",
      c1Subhead: "Plataforma de Gestión para Cliente y Baja Familiaridad Digital",
      c1Prose:
        "El diseño obsoleto y la arquitectura compleja impedían el objetivo dual: eficiencia para el usuario y clara invitación a la actualización de planes (Upgrade).",
      c1Cap1: "Estado previo de la plataforma",
      c1Cap2: "Flujos con fricción visual y ambigüedad",

      f2Title: "Desafíos & Voz Real",
      f2Desc:
        "La plataforma obligaba al usuario a adivinar la funcionalidad por exceso de íconos ambiguos. Eliminamos la fricción mediante microcopy directo sin depender de la alfabetización digital.",
      f2Chip1: "Claridad para el público objetivo",
      f2Chip2: "Flujo de Upgrade viable",
      f2Chip3: "Evitar íconos y jergas ambiguas",
      c2QuoteMain: "“Aumentaremos la accesibilidad y claridad de cada proceso”",
      c2Subhead: "UX Writing y Arquitectura de la Claridad",
      c2Prose:
        "La plataforma actual obligaba al usuario a adivinar la funcionalidad debido a un uso excesivo y ambiguo de iconos. Nuestro enfoque se centró en la eliminación radical de la ambigüedad mediante microcopy directo y una jerarquía tipográfica que comunicara las acciones sin depender de la alfabetización digital del cliente.",
      c2Voice1: "“Alo ¿Donde veo la factura?”",
      c2Voice2: "“No me ha llegado la reunion”",
      c2Voice3: "“¿Con quien hablo para tener mas visitas?”",
      c2Subhead2: "Diseño de Interacción: +Claridad +Estético",
      c2Cap1: "Referente y ordenamiento de información",

      f3Title: "Estrategia",
      f3Desc:
        "Construimos un UI Kit a partir del rediseño web para asegurar consistencia y acelerar la entrega, optimizando la estructura para desktop y simplificando el Upgrade a un solo paso.",
      c3StatLabel: "de usuarios usan Desktop",
      c3StatNote:
        "La solución se construyó sobre la base de un UI Kit creado a partir del rediseño web para asegurar la consistencia y acelerar la entrega. La estructura de información se optimizó para desktop.",
      c3Subhead: "Wireframes",
      c3Prose:
        "Los wireframes se enfocaron en la jerarquía del contenido y en la simplificación del proceso de Upgrade de tres a un solo paso explícito.",

      f4Title: "Tablero de Control",
      f4Desc:
        "El resultado final fue una plataforma con jerarquía de acciones bien definida, acceso claro a la información e interfaz responsiva, cumpliendo con las prioridades de accesibilidad y claridad.",
      c4Quote: "Ahora la plataforma es un “Tablero de Control” de la casa de tus sueños",
      c4Prose:
        "El resultado final fue una plataforma con jerarquía de acciones bien definida, garantizando el acceso claro a la información y una interfaz responsiva, cumpliendo con las prioridades de accesibilidad y claridad.",
      c4Desk1: "Página principal",
      c4Desk2: "Página principal — detalle",
      c4Desk3: "Modal actualización de planes",
      c4Desk4: "Modal confirmación de plan",
      c4Mob1: "Página principal",
      c4Mob2: "Página principal — secciones",
      c4Mob3: "Modal Detalles",
      c4Mob4: "Modal Detalles — cierre",
      c4Ui1: "UI Kit — paleta, botones e inputs",

      f5Title: "El Diseño Ideal",
      f5Desc:
        "Exploramos el flujo ideal con pago automático y firma digital de contrato, pero priorizamos viabilidad técnica para asegurar la venta de inmediato.",
      c5Subhead1: "Upgrade con Pago Automático",
      c5Prose1:
        "Un flujo de upgrade totalmente automatizado que permitía al cliente seleccionar un nuevo plan, configurar los detalles y finalizar el pago en línea en tres pasos, sin intervención del estudio de arquitectura.",
      c5Cap1: "Modales de pago",
      c5Cap2: "Configuración y pago en línea",
      c5Cap3: "Actualización de contrato",
      c5Descarte:
        "En lugar de forzar una implementación costosa, se optó por un flujo de “Upgrade” simplificado y manual (el implementado), que aseguraba el objetivo de negocio inmediato (la venta), manteniendo la viabilidad técnica.",
      c5Subhead2: "Primer Login con Firma de Contrato",
      c5Prose2:
        "Un Login que daba acceso a la revisión del contrato en línea, con opciones para resaltar, añadir notas y mandar a revisión por detalles antes de la firma digital.",
      c5Cap4: "Flujo de primer login",
      c5Cap5: "Revisión de contrato",
      c5Cap6: "Comentarios antes de firma",
      c5Conclusion:
        "El resultado no fue solo un rediseño estético, sino una plataforma que transformó la claridad de uso en una clara oportunidad de negocio.",
      nextLink: "Altafid"
    },
    en: {
      pageTitle: "Los Rios Arquitectos — Case Study | Enzo Núñez",
      crumbMain: "01 OF 04",
      typeVal: "Platform Redesign",
      role1: "UX/UI Design",
      role2: "Information Architecture",
      role3: "UI Kit Design",
      role4: "Testing",

      f1Title: "Context",
      f1Desc:
        "An outdated design and tangled architecture stood in the way of a dual goal: daily efficiency for clients and a clear invitation to upgrade their plan.",
      c1Subhead: "Client Management Platform & Low Digital Familiarity",
      c1Prose:
        "An outdated design and tangled architecture stood in the way of a dual goal: daily efficiency for clients and a clear invitation to upgrade their plan.",
      c1Cap1: "Previous state of the platform",
      c1Cap2: "Workflows with visual friction and ambiguity",

      f2Title: "Challenges & Real Voice",
      f2Desc:
        "The platform forced clients to guess actions due to ambiguous icons. We eliminated guesswork with plain microcopy that never relied on digital literacy.",
      f2Chip1: "Clarity for target audience",
      f2Chip2: "Viable Upgrade flow",
      f2Chip3: "Zero ambiguous icons or jargon",
      c2QuoteMain: "“We will increase the accessibility and clarity of every process”",
      c2Subhead: "UX Writing & Architecture of Clarity",
      c2Prose:
        "The legacy platform forced users to guess functionality due to excessive, ambiguous iconography. Our approach focused on radically removing ambiguity through direct microcopy and typographic hierarchy that communicated actions without relying on the client's digital literacy.",
      c2Voice1: "“Hello, where do I see my invoice?”",
      c2Voice2: "“I haven't received the meeting link”",
      c2Voice3: "“Who do I talk to for more site visits?”",
      c2Subhead2: "Interaction Design: +Clarity +Craft",
      c2Cap1: "Reference benchmark & information sorting",

      f3Title: "Strategy",
      f3Desc:
        "Built on a shared UI Kit derived from the web redesign to keep consistency and speed delivery, optimizing layout for desktop and condensing Upgrade into one explicit step.",
      c3StatLabel: "of users browse on Desktop",
      c3StatNote:
        "The solution was built upon a UI Kit created from the web redesign to ensure consistency and speed up delivery. Information architecture was prioritized for desktop usage.",
      c3Subhead: "Wireframes",
      c3Prose:
        "Wireframes focused on content hierarchy and simplifying the plan Upgrade flow from three steps down to a single explicit action.",

      f4Title: "Control Dashboard",
      f4Desc:
        "A platform with clear action hierarchy, straightforward access to project milestones, and a responsive interface meeting accessibility and clarity priorities.",
      c4Quote: "Now the platform works as a “Control Dashboard” for your dream home",
      c4Prose:
        "The final outcome was a platform with a well-defined action hierarchy, guaranteeing clear access to project information and a responsive interface aligned with accessibility and clarity priorities.",
      c4Desk1: "Main dashboard",
      c4Desk2: "Main dashboard — detail",
      c4Desk3: "Plan upgrade modal",
      c4Desk4: "Plan confirmation modal",
      c4Mob1: "Main view",
      c4Mob2: "Main view — sections",
      c4Mob3: "Details modal",
      c4Mob4: "Details modal — close",
      c4Ui1: "UI Kit — palette, buttons & inputs",

      f5Title: "The Ideal Design",
      f5Desc:
        "We explored automated checkout upgrades and digital contract signing, then prioritized technical feasibility to unlock immediate sales.",
      c5Subhead1: "Upgrade with Automated Checkout",
      c5Prose1:
        "A fully automated upgrade flow allowing clients to select a new plan, configure details, and finish online payment in three steps without studio intervention.",
      c5Cap1: "Payment modals",
      c5Cap2: "Online configuration & checkout",
      c5Cap3: "Contract update",
      c5Descarte:
        "Instead of forcing a costly implementation, we chose a simplified manual Upgrade flow (the shipped version) that secured the immediate business goal (sales) while keeping engineering feasible.",
      c5Subhead2: "First Login with Contract Signing",
      c5Prose2:
        "A first-time login giving access to online contract review, letting clients highlight clauses, attach notes, and request revisions before digital signature.",
      c5Cap4: "First login flow",
      c5Cap5: "Online contract review",
      c5Cap6: "Pre-signature review comments",
      c5Conclusion:
        "The outcome wasn't just a visual refresh — it turned everyday clarity into a concrete business opportunity.",
      nextLink: "Altafid"
    }
  },

  altafid: {
    es: {
      pageTitle: "Altafid — Caso de estudio | Enzo Núñez",
      crumbMain: "02 DE 04",
      typeVal: "Fintech diseño",
      formatVal: "Modular por rol",
      role1: "TAMP · 11 módulos",
      role2: "UX/UI & Prototipos",
      role3: "QA Remoto (China)",
      role4: "Liderazgo temporal UX/UI",
      briefTag: "/// CONTEXTO // PLATAFORMA TAMP",
      briefHeading: "Gestión de activos de principio a fin",
      briefP1:
        "Lideré iniciativas de diseño para una plataforma TAMP (gestión de activos) que supera lo tradicional. Trabajé desde la investigación hasta prototipos animados, siempre alineando experiencia de usuario y objetivos de negocio.",
      briefP2:
        "Gestioné el QA con equipos remotos (China) y aporté con conocimientos frontend (HTML/CSS/JS) para mejorar eficiencia. Además, asumí liderazgo temporal del equipo UX/UI, optimizando procesos y comunicación interna.",

      r1Title: "Admin Side",
      r1Badge: "5 MÓDULOS",
      r1Desc:
        "Módulos operativos y de gestión financiera para administradores de la plataforma TAMP.",
      r2Title: "Advisor",
      r2Badge: "3 MÓDULOS",
      r2Desc:
        "Flujos diarios para asesores financieros: acceso, gestión de tareas y agendamiento.",
      r3Title: "Usuario",
      r3Badge: "3 MÓDULOS",
      r3Desc:
        "Experiencia final de cliente: configuraciones, perfil de riesgo y dashboard principal.",

      tUx: "Experiencia de usuario",
      tUi: "Diseño UI",
      tLead: "Líder de diseño",
      tMicro: "Microinteracciones",

      modBilling: "Billing center",
      modAvail: "Team availability",
      modAvailFull: "Team availability management",
      modHhCtrl: "Households control",
      modHhCtrlFull: "Households control center",
      modPortfolio: "Portfolio",
      modHousehold: "Household",
      modLogin: "Login",
      modTask: "Task",
      modAppt: "Appointment",
      modSettings: "Configuraciones",
      modRisk: "Riesgo y tolerancia",
      modRiskFull: "Cuestionario de riesgo y tolerancia",
      modDash: "Dashboard",

      capMain: "Vista principal",
      capMainDet: "Vista principal — detalle",
      capBillTab: "Facturación - Tab",
      capBillCreate: "Grupo de facturación - Proceso de creación",
      capPayouts: "Historial de pago - Tab",
      capAvailCfg: "Configuración de disponibilidad",
      capApptInt: "Integración con agenda y horarios",
      capHhMgmt: "Vista principal — gestión",
      capHhSwitch: "Proceso de cambio de household",
      capAssets: "Detalle de activos",
      capSankey: "Sankey diagram Variations",
      capAccounts: "Vista de cuentas",
      capSecAcc: "Sección cuentas",
      capSecAdv: "Sección advisors",
      capSecCli: "Sección clientes",
      capFlow: "Flow",
      capTaskDet: "Detalle de tarea",
      capApptConf: "Flujo de confirmación",
      capUserPref: "Preferencias de usuario",
      capTolQuiz: "Cuestionario de tolerancia",
      capRiskQuiz: "Cuestionario de riesgo",

      prevLink: "Los Rios Arquitectos",
      nextLink: "Bazhars"
    },
    en: {
      pageTitle: "Altafid — Case Study | Enzo Núñez",
      crumbMain: "02 OF 04",
      typeVal: "Fintech Design",
      formatVal: "Role-based Modular",
      role1: "TAMP · 11 modules",
      role2: "UX/UI & Prototypes",
      role3: "Remote QA (China)",
      role4: "Interim UX/UI Lead",
      briefTag: "/// CONTEXT // TAMP PLATFORM",
      briefHeading: "End-to-end wealth management workflows",
      briefP1:
        "Led design initiatives for a TAMP (asset management) platform going beyond traditional wealth tools — working end-to-end from research to animated prototypes, aligning UX and business goals.",
      briefP2:
        "Coordinated design QA with remote engineering teams (China) and contributed frontend knowledge (HTML/CSS/JS) to speed delivery. Also stepped in as interim UX/UI team lead, streamlining processes and internal communication.",

      r1Title: "Admin Side",
      r1Badge: "5 MODULES",
      r1Desc:
        "Operational and financial management modules built for TAMP platform administrators.",
      r2Title: "Advisor",
      r2Badge: "3 MODULES",
      r2Desc:
        "Daily workflows for financial advisors: login access, task tracking, and appointment scheduling.",
      r3Title: "End User",
      r3Badge: "3 MODULES",
      r3Desc:
        "End-client experience: user settings, risk & tolerance profiling, and main dashboard.",

      tUx: "User Experience",
      tUi: "UI Design",
      tLead: "Design Lead",
      tMicro: "Micro-interactions",

      modBilling: "Billing center",
      modAvail: "Team availability",
      modAvailFull: "Team availability management",
      modHhCtrl: "Households control",
      modHhCtrlFull: "Households control center",
      modPortfolio: "Portfolio",
      modHousehold: "Household",
      modLogin: "Login",
      modTask: "Task",
      modAppt: "Appointment",
      modSettings: "Settings",
      modRisk: "Risk & tolerance",
      modRiskFull: "Risk & tolerance questionnaire",
      modDash: "Dashboard",

      capMain: "Main view",
      capMainDet: "Main view — detail",
      capBillTab: "Billing — Tab",
      capBillCreate: "Billing group — Creation flow",
      capPayouts: "Payout history — Tab",
      capAvailCfg: "Availability configuration",
      capApptInt: "Calendar & schedule integration",
      capHhMgmt: "Main view — management",
      capHhSwitch: "Household switch workflow",
      capAssets: "Asset allocation detail",
      capSankey: "Sankey diagram variations",
      capAccounts: "Accounts overview",
      capSecAcc: "Accounts section",
      capSecAdv: "Advisors section",
      capSecCli: "Clients section",
      capFlow: "Flow",
      capTaskDet: "Task detail",
      capApptConf: "Confirmation flow",
      capUserPref: "User preferences",
      capTolQuiz: "Tolerance questionnaire",
      capRiskQuiz: "Risk questionnaire",

      prevLink: "Los Rios Arquitectos",
      nextLink: "Bazhars"
    }
  },

  bazhars: {
    es: {
      pageTitle: "Bazhars — Caso de estudio | Enzo Núñez",
      crumbMain: "03 DE 04",
      typeVal: "Re-diseño Ecommerce",
      role1: "Arquitectura de información",
      role2: "Experiencia de usuario",
      role3: "Diseño de interfaz",
      role4: "Diseño UI Kit",

      f1Title: "Contexto",
      f1Desc:
        "Bazhars, retailer chileno de alfombras, tenía una navegación saturada, falta de coherencia visual y CTAs poco claros que no guiaban al usuario hacia su alfombra ideal.",
      c1Subhead1: "Rediseño visual",
      c1Prose1:
        "Bazhars, retailer chileno de alfombras, necesitaba modernizar la estética. Su sitio original tenía una navegación saturada, falta de coherencia visual y CTAs poco claros, restando fluidez a la experiencia.",
      c1Cap1: "Sitio original",
      c1Cap2: "Falta de jerarquía en CTAs",
      c1Subhead2: "Re-diseño web",
      c1Prose2:
        "Tras analizar referentes, identificamos que el sitio no guiaba al usuario hacia su alfombra ideal, ignorando preguntas naturales del cliente.",

      f2Title: "Desafíos & Referentes",
      f2Desc:
        "Sin público objetivo definido ni datos de comportamiento previos, y migrando de Magento 1 a Magento Cloud, estudiamos referentes globales con CTAs claros e identificables.",
      f2Chip1: "Público objetivo no definido",
      f2Chip2: "Sin referencias de comportamiento",
      f2Chip3: "Magento 1 → Magento Cloud",
      c2Quote: "“No reinventamos la rueda”",
      c2Subhead: "Coherencia visual en CTAs",
      c2Prose:
        'Los referentes usaban CTAs consistentes en tipografía, tamaño y colores contrastantes. Acciones como "Comprar ahora" o "Ver detalles" eran inmediatamente identificables, a diferencia de los CTAs utilizados en Bazhars.',
      c2Cap1: "Referente de CTAs consistentes",
      c2Cap2: "Navegación basada en preguntas",

      f3Title: "Navegación Conversacional",
      f3Desc:
        "Miramos la conversación natural entre un cliente y un vendedor en tienda para transformar esas preguntas reales en secciones visuales y wireframes mobile first.",
      c3Prose1:
        "Para diseñar una experiencia realmente útil, nos hicimos preguntas claves que obtuvimos de mirar la conversación natural que tendría un cliente con un vendedor en la tienda.",
      c3Voice1: "“No sé qué busco”",
      c3Voice2: "“¿Cuál sería mi alfombra ideal?”",
      c3Voice3: "“Esta alfombra es perfecta para mi espacio”",
      c3Cap1: "Navegación conversacional",
      c3Quote: "Como que estuviéramos hablando con un vendedor(a)",
      c3Prose2:
        "Transformar las preguntas en secciones visuales, haciendo que la búsqueda sea natural.",
      c3Cap2: "Wireframes — Home",
      c3Cap3: "Mobile first — Product List Page",

      f4Title: "Solución & Prototipos",
      f4Desc:
        "Validamos internamente cada flujo desde la navegación por filtros hasta la visualización de productos, asegurando consistencia visual y una navegación guiada.",
      c4Quote: "Bazhars, una navegación conversacional y consistente visualmente.",
      c4Prose:
        "Validamos internamente cada flujo desde la navegación por filtros hasta la visualización de productos asegurando que cada interacción fuera intuitiva y coherente con los referentes estudiados.",
      c4Home: "Inicio / Home",
      c4Plp: "Product List Page",
      c4Pdp: "Product Detail Page",
      c4Ui1: "UI Kit — Botones",
      c4Ui2: "UI Kit — Inputs y selectores",

      f5Title: "Conclusión",
      f5Desc:
        "Sin datos de usuarios ni público definido, aprendimos de referentes globales, adaptamos al contexto local y priorizamos simplicidad visual y funcional.",
      c5Prose:
        "Este proyecto ejemplifica cómo enfrentar desafíos complejos con recursos limitados. Sin datos de usuarios ni público definido, optamos por aprender de los mejores: estudiamos referentes globales, adaptamos sus soluciones al contexto local y priorizamos la simplicidad visual y funcional.",
      c5Conclusion:
        "El resultado no fue solo un rediseño, sino una base escalable y centrada en el usuario.",
      prevLink: "Altafid",
      nextLink: "The House of Marley"
    },
    en: {
      pageTitle: "Bazhars — Case Study | Enzo Núñez",
      crumbMain: "03 OF 04",
      typeVal: "E-commerce Redesign",
      role1: "Information Architecture",
      role2: "User Experience",
      role3: "Interface Design",
      role4: "UI Kit Design",

      f1Title: "Context",
      f1Desc:
        "Bazhars, a Chilean rug retailer, had cluttered navigation, visual inconsistency, and weak CTAs that failed to guide shoppers toward the right rug.",
      c1Subhead1: "Visual Redesign",
      c1Prose1:
        "Bazhars, a Chilean rug retailer, needed to modernize its look and feel. The original site suffered from cluttered navigation, inconsistent visuals, and unclear CTAs that broke shopping flow.",
      c1Cap1: "Original storefront",
      c1Cap2: "Lack of CTA hierarchy",
      c1Subhead2: "Web Redesign",
      c1Prose2:
        "After reviewing benchmarks, we realized the storefront never guided shoppers toward their ideal rug, ignoring the natural questions customers ask.",

      f2Title: "Challenges & Benchmarks",
      f2Desc:
        "With no defined persona or behavioral analytics, and migrating from Magento 1 to Magento Cloud, we studied global benchmarks with unmistakable CTAs.",
      f2Chip1: "Undefined target audience",
      f2Chip2: "No behavioral analytics",
      f2Chip3: "Magento 1 → Magento Cloud",
      c2Quote: "“We didn't reinvent the wheel”",
      c2Subhead: "Visual Consistency in CTAs",
      c2Prose:
        'Benchmarks used consistent CTAs in typography, scale, and high-contrast colors. Actions like "Buy now" or "View details" were instantly scannable — unlike the existing Bazhars storefront.',
      c2Cap1: "Benchmark of consistent CTAs",
      c2Cap2: "Question-driven navigation",

      f3Title: "Conversational Navigation",
      f3Desc:
        "We modeled the natural dialogue between shopper and in-store salesperson, turning real questions into visual browsing sections and mobile-first wireframes.",
      c3Prose1:
        "To design a genuinely helpful experience, we mapped the exact questions that arise in a natural conversation between a customer and a salesperson in the showroom.",
      c3Voice1: "“I don't know what I'm looking for”",
      c3Voice2: "“Which rug would be ideal for me?”",
      c3Voice3: "“This rug fits my space perfectly”",
      c3Cap1: "Conversational navigation map",
      c3Quote: "Like talking directly with an in-store advisor",
      c3Prose2:
        "Turning customer questions into visual storefront sections so discovery feels effortless.",
      c3Cap2: "Wireframes — Home",
      c3Cap3: "Mobile first — Product List Page",

      f4Title: "Solution & Prototypes",
      f4Desc:
        "We internally validated every flow from filter browsing to product detail pages, ensuring intuitive interactions and visual consistency.",
      c4Quote: "Bazhars — conversational navigation paired with visual consistency.",
      c4Prose:
        "We internally validated every flow from category filtering to product views, making sure each interaction felt intuitive and faithful to the studied benchmarks.",
      c4Home: "Home",
      c4Plp: "Product List Page",
      c4Pdp: "Product Detail Page",
      c4Ui1: "UI Kit — Buttons",
      c4Ui2: "UI Kit — Inputs & selectors",

      f5Title: "Conclusion",
      f5Desc:
        "With no analytics or pre-defined persona, we learned from global leaders, adapted locally, and prioritized visual and functional simplicity.",
      c5Prose:
        "This project shows how to tackle complex challenges under tight constraints. Without user data or a defined audience, we learned from the best: studying global benchmarks, adapting them to the local market, and prioritizing visual and functional clarity.",
      c5Conclusion:
        "The result wasn't just a redesign, but a scalable, user-centered foundation.",
      prevLink: "Altafid",
      nextLink: "The House of Marley"
    }
  },

  thom: {
    es: {
      pageTitle: "The House of Marley — Caso de estudio | Enzo Núñez",
      crumbMain: "04 DE 04",
      typeVal: "Re-diseño Ecommerce",
      role1: "Experiencia de usuario",
      role2: "Diseño de interfaz",
      role3: "Diseño UI Kit",
      role4: "Frontend (HTML/CSS)",

      f1Title: "Contexto",
      f1Desc:
        "Unificar el lenguaje global de The House of Marley para el comercio local en Chile, elevando el sitio anterior a la altura de su promesa de calidad.",
      c1Subhead: "Rediseño para cumplir promesas de calidad",
      c1Cap1: "Sitio anterior en Chile",

      f2Title: "Desafíos & 4 Objetivos",
      f2Desc:
        "Mi primer proyecto desde cero: generar confianza sin reseñas iniciales y comunicar specs técnicas sin saturar, dentro de las restricciones de VTEX IO.",
      f2Chip1: "Mi primer proyecto desde 0",
      f2Chip2: "Confianza sin reseñas iniciales",
      f2Chip3: "Specs sin saturar",
      f2Chip4: "Restricciones VTEX IO",
      c2Quote: "“Sigamos a nuestra familia de THOM por el mundo”",
      c2Cap1: "Imágenes a gran escala como protagonistas",
      c2Cap2: "Jerarquía clara en botones y CTAs",
      c2Cap3: "Elementos que aceleren la navegación",
      c2Cap4: "Reseñas como herramienta de confianza desde cero",

      f3Title: "Esencia sobre Tecnicismos",
      f3Desc:
        "Inspirados en THOM USA, priorizamos la conexión emocional — música, vida y aire libre — diseñada con enfoque mobile first.",
      c3Q1: "“¿Cómo hacemos al público confiar en los productos?”",
      c3Q2: "“¿Qué les mostramos para que se identifiquen con THOM?”",
      c3Subhead1: "Estilo sobre tecnicismos — Referente THOM USA",
      c3Cap1: "Referente THOM USA",
      c3Quote: "La música, la vida y el aire libre conectan con la calidad de THOM",
      c3Subhead2: "Mobile first",
      c3Prose:
        "Diseñamos con este enfoque para garantizar que la esencia de THOM se comunicara con claridad en mobile: imágenes a gran escala, gestos táctiles intuitivos y acceso rápido a acciones clave sin saturar la pantalla.",
      c3Cap2: "Wireframes — Home",
      c3Cap3: "Wireframes — Product Detail Page",

      f4Title: "Solución & Prototipos",
      f4Desc:
        "Equilibramos belleza visual y usabilidad para integrar lo técnico de forma natural en el viaje emocional del usuario.",
      c4Quote: "THOM, diseño que suena tan bien como se ve",
      c4Prose:
        "Diseñamos prototipos que equilibraban la belleza visual con la usabilidad, garantizando que los elementos técnicos se integraran de forma natural en el viaje emocional del usuario.",
      c4Home: "Inicio / Home",
      c4Plp: "Product List Page",
      c4Pdp: "Product Detail Page",
      c4Ui1: "UI Kit — Botones / Selectores",
      c4Ui2: "UI Kit — Inputs y Overlays",

      f5Title: "Conclusión",
      f5Desc:
        "Incluso con restricciones de un nuevo CMS y sin datos iniciales de reseñas, logramos una experiencia fiel a la marca global.",
      c5Conclusion:
        "Este proyecto demostró que, incluso con restricciones técnicas por un nuevo CMS y sin datos iniciales de reseñas, es posible crear una experiencia digital que refleje la esencia de una marca global.",
      prevLink: "Bazhars"
    },
    en: {
      pageTitle: "The House of Marley — Case Study | Enzo Núñez",
      crumbMain: "04 OF 04",
      typeVal: "E-commerce Redesign",
      role1: "User Experience",
      role2: "Interface Design",
      role3: "UI Kit Design",
      role4: "Frontend (HTML/CSS)",

      f1Title: "Context",
      f1Desc:
        "Unifying The House of Marley's global language for Chile's local storefront, raising the site to match the brand's quality promise.",
      c1Subhead: "Redesigning to deliver on quality promises",
      c1Cap1: "Previous storefront in Chile",

      f2Title: "Challenges & 4 Goals",
      f2Desc:
        "My first project from scratch: building trust with zero initial reviews and presenting technical specs without clutter inside VTEX IO constraints.",
      f2Chip1: "First project from scratch",
      f2Chip2: "Trust without initial reviews",
      f2Chip3: "Specs without clutter",
      f2Chip4: "VTEX IO constraints",
      c2Quote: "“Let's follow our global THOM family around the world”",
      c2Cap1: "Large-scale photography taking center stage",
      c2Cap2: "Clear hierarchy across buttons and CTAs",
      c2Cap3: "Shortcuts that accelerate browsing",
      c2Cap4: "Reviews built as a trust layer from day one",

      f3Title: "Essence Over Jargon",
      f3Desc:
        "Inspired by THOM USA, we prioritized emotional connection — music, life, and the outdoors — crafted mobile first.",
      c3Q1: "“How do we make shoppers trust the products?”",
      c3Q2: "“What do we show so people identify with THOM?”",
      c3Subhead1: "Style over technicalities — THOM USA Benchmark",
      c3Cap1: "THOM USA reference",
      c3Quote: "Music, life, and the outdoors connect directly with THOM's craft",
      c3Subhead2: "Mobile first",
      c3Prose:
        "We designed mobile first so THOM's essence came across effortlessly on small screens: bold imagery, natural touch gestures, and fast access to key actions without visual clutter.",
      c3Cap2: "Wireframes — Home",
      c3Cap3: "Wireframes — Product Detail Page",

      f4Title: "Solution & Prototypes",
      f4Desc:
        "Balancing visual craft with usability so technical specs weave naturally into the shopper's emotional journey.",
      c4Quote: "THOM — design that sounds as good as it looks",
      c4Prose:
        "We crafted prototypes balancing visual craft and usability, ensuring technical details integrated naturally within the user's emotional journey.",
      c4Home: "Home",
      c4Plp: "Product List Page",
      c4Pdp: "Product Detail Page",
      c4Ui1: "UI Kit — Buttons / Selectors",
      c4Ui2: "UI Kit — Inputs & Overlays",

      f5Title: "Conclusion",
      f5Desc:
        "Even under new CMS constraints and zero starting reviews, we delivered an experience worthy of a global brand.",
      c5Conclusion:
        "This project proved that even with technical constraints from a new CMS and no starting review data, it's possible to craft a digital experience true to a global brand's essence.",
      prevLink: "Bazhars"
    }
  }
};

let currentLang = "es";

export function applyCaseLanguage(lang, { notify = true } = {}) {
  const next = lang === "en" ? "en" : "es";
  currentLang = next;
  const caseId = document.body?.dataset.case || "";
  const dict = {
    ...(COMMON[next] || COMMON.es),
    ...((CASES[caseId] && CASES[caseId][next]) || {})
  };

  document.documentElement.lang = next;
  if (dict.pageTitle) document.title = dict.pageTitle;

  try {
    localStorage.setItem("portfolio_lang", next);
  } catch {
    // Ignore storage error
  }

  document.querySelectorAll("[data-ci18n]").forEach((el) => {
    const key = el.dataset.ci18n;
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-ci18n-html]").forEach((el) => {
    const key = el.dataset.ci18nHtml;
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-ci18n-aria]").forEach((el) => {
    const key = el.dataset.ci18nAria;
    if (key && dict[key] !== undefined) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  document.querySelectorAll("[data-ci18n-tooltip]").forEach((el) => {
    const key = el.dataset.ci18nTooltip;
    if (key && dict[key] !== undefined) {
      el.setAttribute("data-tooltip", dict[key]);
    }
  });

  document.querySelectorAll("[data-lang-set]").forEach((btn) => {
    const active = btn.dataset.langSet === next;
    btn.setAttribute("aria-pressed", String(active));
  });

  if (notify) {
    window.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang: next } }));
  }
}

export function initCaseLanguage() {
  let saved = "es";
  try {
    saved = localStorage.getItem("portfolio_lang") === "en" ? "en" : "es";
  } catch {
    saved = "es";
  }
  applyCaseLanguage(saved, { notify: false });
  return saved;
}
