/* ==========================================================================
   V3 BILINGUAL ENGINE (ES / EN) — Zero invented metrics or copy
   Persists preference in localStorage("portfolio_lang") and updates DOM + Manifesto + Experience
   ========================================================================== */

export const I18N_DICT = {
  es: {
    pageTitle: "Enzo Núñez — Product Designer & UX Strategist",
    skipLink: "Saltar al contenido principal",
    preloaderPause: "Pausar",
    preloaderSkip: "Saltar [ESC]",
    navProjects: "proyectos",
    navPersona: "persona",
    navExperience: "experiencia",
    navTools: "herramientas",
    navBonus: "bonus",
    navCta: "café pa’ conversar",
    heroBio1: "Diseño y construyo soluciones digitales que equilibran objetivos comerciales, capacidad técnica y experiencia de usuario.",
    heroBio2: "Resumen: hago el trabajo fácil y eficiente.",
    crumbProjectsPre: "proyectos",
    crumbProjectsMain: "DESTACADOS",
    crumbPersonaPre: "sobre mi",
    crumbPersonaMain: "PERSONA",
    crumbExpPre: "trayectoria",
    crumbExpMain: "EXPERIENCIA",
    crumbStackPre: "stack",
    crumbStackMain: "TÉCNICO",
    crumbBonusMain: "BONUS",
    crumbFooterPre: "café pa’",
    crumbFooterMain: "CONVERSAR",
    btnOpenProject: "abrir proyecto",
    btnComingSoon: "próximamente",
    lockedTag: "/// ACCESO RESTRINGIDO",
    lockedTitle: "Caso en preparación",
    linkAboutPersona: "sobre mi persona",
    linkDefinesMe: "me representa ser",
    tagRedesign: "Re-diseño",
    tagWebPlatform: "Plataforma Web",
    tagUxUi: "Diseño UX/UI",
    tagFintech: "Fintech",
    tagAutomotive: "Automotriz",
    tagEcommerce: "e-commerce",
    projTecnosurDesc: "De un sitio olvidado sin inventario real a una propuesta pensada para resolver las dudas de compra antes de pisar la sucursal.",
    projLosRiosDesc: "Transformando una estética descontinuada a una intuitiva y contemporánea.",
    projAltafidDesc: "Convirtiendo extensos y complejos procesos financieros, en flujos limpios e interconectados de principio a fin.",
    projBazharsDesc: "Transformando una estética olvidada y saturada, en un catálogo limpio, guiado y directo para el usuario.",
    projThomDesc: "Unificando el lenguaje universal de la marca para el comercio nacional.",
    manifestoHtml:
      'Juego a <span class="manifesto-accent">diseñar</span> en nivel pesadilla: descifro logística, negocio y <span class="manifesto-accent">sistemas complejizados</span>. Con interfaces, prototipos y testeos como <span class="manifesto-accent">herramientas</span>, las transformo en rutas <span class="manifesto-accent">fluidas y sencillas</span>.',
    manifestoAria:
      "Juego a diseñar en nivel pesadilla: descifro logística, negocio y sistemas complejizados. Con interfaces, prototipos y testeos como herramientas, las transformo en rutas fluidas y sencillas.",
    pillar1Title: "Multifacético",
    pillar1P1:
      "He trabajado en packaging, marketing digital, ecommerce y startups fintech, pero mi forma de diseñar no viene solo del currículum. El deporte, mis hobbies y las distintas actividades que he probado me moldearon una mente que no se encierra en lo que ya conoce.",
    pillar1P2:
      "Por eso, cuando enfrento procesos complejos, aplico pensamiento asociativo: miro más allá de las herramientas que tiene la empresa, cruzo aprendizajes de otros mundos y los combino para armar soluciones completas — en estrategia y ejecución — que resuelven el negocio y elevan la experiencia del usuario.",
    pillar2Title: "Pragmático",
    pillar2P1: "Diseñar bien no es correr siempre en línea recta y cada proyecto es una etapa de distinto nivel.",
    pillar2P2: "Observar el entorno y calibrar mis herramientas con buen ritmo, es mi ambiente natural.",
    pillar2P3: "La metodología está para servir al producto, no al revés, y mi método es crear complementos escalables, no parches desechables.",
    pillar3Title: "Involucrado",
    pillar3P1: "Soy metiche del conocimiento por naturaleza: me entretiene entender cómo funcionan las cosas, aunque no me las hayan preguntado.",
    pillar3P2:
      "Siempre ando aprendiendo y buscando cosas nuevas, interesantes y modernas porque me mueve encontrar y dominar herramientas que le hagan la vida más fácil tanto a los míos como a cualquiera que se cruce con lo que diseño.",
    playFooterNote:
      "/// MÓDULOS LIBRES — Te invito a jugar: arrastra las ventanas desde su barra superior, apílalas o muévelas con las flechas del teclado.",
    expDate0: "May ‘26 - Actualidad",
    expRole0: "Digital Product Onsite",
    expDate1: "Feb ‘24 - May ‘26",
    expRole1: "Diseñador Web",
    expDate2: "Jun ‘22 - Sep ‘23",
    expRole2: "Diseñador UX/UI",
    expDate3: "Jun ‘20 - Jun ‘22",
    expRole3: "Diseñador UX/UI",
    expDate4: "Feb ‘20 - Jun ‘20",
    expRole4: "Diseñador Gráfico",
    loadout1Title: "Diseño y testeo",
    loadout2Title: "Desarrollo Web",
    loadout3Title: "CMS & Page Builder",
    bonusBaristaBar: "BARISTA HUSTLE // DIC ‘23 - ACTUALIDAD",
    bonusBaristaTitle: "Barista Profesional",
    bonusBaristaHtml:
      "Barista en mi casa desde el 2021 y el 2023 me certifiqué en Barista Hustle, para luego en Diciembre de ese mismo año comenzar a trabajar como barista hasta hoy. <strong>No lo dejaré, me llena el alma.</strong>",
    bonusVolleyBar: "CASI PRO’ // RANKING · ABR ‘17 - NOV ‘23",
    bonusVolleyTitle: "Voleibolista",
    bonusV1Html: "<strong>3er Lugar LGBTGames Buenos Aires</strong> — Adapli",
    bonusV2Html: "<strong>3er Lugar Liga Nacional A2</strong> — Club Hellfish",
    bonusV3Html: "<strong>Pre-nomina Sudamericano de Clubes</strong> — Club Excelsior",
    bonusV4Html: "1er Lugar Fed. de Quilicura · <strong>Mejor atacante</strong> — Club AVN",
    bonusV5Html: "<strong>3er Liga Nacional A2</strong> — C.D. Fullvoley",
    bonusV6Html: "<strong>3er Lugar Odesup V Region</strong> — DuocUC Viña del Mar",
    bonusSkaterTitle: "Skater",
    bonusSkaterCopy: "Desde el 2010 y derrepente ahora.",
    bonusLangsBar: "/// COMMS // IDIOMAS · 3 CANALES",
    langEsName: "Español",
    langEsLevel: "Nativo",
    langEnName: "Inglés",
    langEnLevel: "Avanzado / Hablado y escrito",
    langFrName: "Francés",
    langFrLevel: "Básico / Hablado y escrito",
    footerUp: "arriba",
    footerUpAria: "Volver arriba",
    footerMonument: "Conversemos!",
    footerLead: "Si te gustó mi trabajo y/o perfil, cuéntame qué desafío tiene tu producto o equipo y veamos cómo resolverlo juntos.",
    footerBookCta: "Agendemos ese café",
    footerConnectCta: "Conectemos",
    sysContrastLabel: "Alto contraste",
    sysContrastShort: "Contraste",
    trackProj: "01 PROY",
    trackPers: "02 PERS",
    trackExp: "03 EXP",
    trackStack: "04 STCK",
    trackBonus: "05 BNS",
    preloaderAria: "Pantalla de carga inicial",
    brandHomeAria: "Enzo Núñez — Ir al inicio",
    mainNavAria: "Navegación principal",
    mobileNavAria: "Navegación móvil",
    menuOpenAria: "Abrir menú",
    menuCloseAria: "Cerrar menú",
    telemetryAria: "Progreso de secciones",
    subpipsAria: "Proyectos destacados 1 a 5",
    trackJumpProj: "Ir a Proyectos",
    trackJumpPers: "Ir a Persona",
    trackJumpExp: "Ir a Experiencia",
    trackJumpStack: "Ir a Herramientas",
    trackJumpBonus: "Ir a Bonus",
    footerConnectAria: "Conectemos en LinkedIn",
    sysDockAria: "Controles de idioma y accesibilidad",
    sysFabAria: "Abrir opciones de idioma y alto contraste"
  },
  en: {
    pageTitle: "Enzo Núñez — Product Designer & UX Strategist",
    skipLink: "Skip to main content",
    preloaderPause: "Pause",
    preloaderSkip: "Skip [ESC]",
    navProjects: "projects",
    navPersona: "persona",
    navExperience: "experience",
    navTools: "tools",
    navBonus: "bonus",
    navCta: "coffee & chat",
    heroBio1: "I design and build digital solutions that balance business goals, technical capability, and user experience.",
    heroBio2: "Summary: I make the work easy and efficient.",
    crumbProjectsPre: "featured",
    crumbProjectsMain: "PROJECTS",
    crumbPersonaPre: "about me",
    crumbPersonaMain: "PERSONA",
    crumbExpPre: "career",
    crumbExpMain: "EXPERIENCE",
    crumbStackPre: "tech",
    crumbStackMain: "STACK",
    crumbBonusMain: "BONUS",
    crumbFooterPre: "coffee &",
    crumbFooterMain: "LET'S CHAT",
    btnOpenProject: "open project",
    btnComingSoon: "coming soon",
    lockedTag: "/// RESTRICTED ACCESS",
    lockedTitle: "Case study coming soon",
    linkAboutPersona: "about my persona",
    linkDefinesMe: "what defines me",
    tagRedesign: "Redesign",
    tagWebPlatform: "Web Platform",
    tagUxUi: "UX/UI Design",
    tagFintech: "Fintech",
    tagAutomotive: "Automotive",
    tagEcommerce: "e-commerce",
    projTecnosurDesc: "From a neglected site with out-of-sync stock to a Mobile First proposal built to answer buyer doubts before visiting the showroom.",
    projLosRiosDesc: "Transforming a dated visual identity into an intuitive, contemporary digital platform.",
    projAltafidDesc: "Turning lengthy, complex financial processes into clean, end-to-end connected workflows.",
    projBazharsDesc: "Transforming a neglected, cluttered storefront into a clean, guided, direct shopping catalog.",
    projThomDesc: "Unifying the global brand language for the local e-commerce market.",
    manifestoHtml:
      'I play <span class="manifesto-accent">design</span> on nightmare mode: I decode logistics, business, and <span class="manifesto-accent">complex systems</span>. With interfaces, prototypes, and testing as <span class="manifesto-accent">tools</span>, I turn them into <span class="manifesto-accent">fluid, simple</span> paths.',
    manifestoAria:
      "I play design on nightmare mode: I decode logistics, business, and complex systems. With interfaces, prototypes, and testing as tools, I turn them into fluid, simple paths.",
    pillar1Title: "Multifaceted",
    pillar1P1:
      "I have worked across packaging, digital marketing, e-commerce, and fintech startups — yet my way of designing doesn't come from a résumé alone. Sports, hobbies, and every discipline I've explored shaped a mind that refuses to stay locked inside what it already knows.",
    pillar1P2:
      "That's why when tackling complex processes I apply associative thinking: I look beyond a company's default toolkit, cross-pollinate ideas from other worlds, and combine them into complete solutions — in strategy and execution — that serve the business and elevate user experience.",
    pillar2Title: "Pragmatic",
    pillar2P1: "Designing well isn't always running in a straight line, and every project is a stage at a different level.",
    pillar2P2: "Observing the environment and calibrating my tools at the right pace is my natural habitat.",
    pillar2P3: "Methodology exists to serve the product, not the other way around — my method is building scalable extensions, not disposable patches.",
    pillar3Title: "Hands-on",
    pillar3P1: "I'm naturally curious about how things work — I enjoy digging into systems even when nobody asked me to.",
    pillar3P2:
      "I'm constantly learning and hunting for fresh, smart, modern tools because what drives me is finding and mastering ways to make life easier for my team and anyone interacting with what I design.",
    playFooterNote:
      "/// FREE MODULES — Feel free to play: drag windows from their top bar, stack them, or nudge them with arrow keys.",
    expDate0: "May ‘26 - Present",
    expRole0: "Digital Product Onsite",
    expDate1: "Feb ‘24 - May ‘26",
    expRole1: "Web Designer",
    expDate2: "Jun ‘22 - Sep ‘23",
    expRole2: "UX/UI Designer",
    expDate3: "Jun ‘20 - Jun ‘22",
    expRole3: "UX/UI Designer",
    expDate4: "Feb ‘20 - Jun ‘20",
    expRole4: "Graphic Designer",
    loadout1Title: "Design & Testing",
    loadout2Title: "Web Development",
    loadout3Title: "CMS & Page Builder",
    bonusBaristaBar: "BARISTA HUSTLE // DEC ‘23 - PRESENT",
    bonusBaristaTitle: "Professional Barista",
    bonusBaristaHtml:
      "Home barista since 2021, certified at Barista Hustle in 2023, and working professionally as a barista since December of that same year. <strong>I won't give it up — it fills my soul.</strong>",
    bonusVolleyBar: "ALMOST PRO // RANKING · APR ‘17 - NOV ‘23",
    bonusVolleyTitle: "Volleyball Player",
    bonusV1Html: "<strong>3rd Place LGBTGames Buenos Aires</strong> — Adapli",
    bonusV2Html: "<strong>3rd Place National League A2</strong> — Club Hellfish",
    bonusV3Html: "<strong>South American Club Championship Pre-selection</strong> — Club Excelsior",
    bonusV4Html: "1st Place Quilicura Fed. · <strong>Best Spiker</strong> — Club AVN",
    bonusV5Html: "<strong>3rd Place National League A2</strong> — C.D. Fullvoley",
    bonusV6Html: "<strong>3rd Place Odesup V Region</strong> — DuocUC Viña del Mar",
    bonusSkaterTitle: "Skater",
    bonusSkaterCopy: "Since 2010 and still rolling now and then.",
    bonusLangsBar: "/// COMMS // LANGUAGES · 3 CHANNELS",
    langEsName: "Spanish",
    langEsLevel: "Native",
    langEnName: "English",
    langEnLevel: "Advanced / Spoken & written",
    langFrName: "French",
    langFrLevel: "Basic / Spoken & written",
    footerUp: "top",
    footerUpAria: "Back to top",
    footerMonument: "Let's talk!",
    footerLead: "If you liked my work or profile, tell me about the challenge your product or team is facing and let's solve it together.",
    footerBookCta: "Book that coffee",
    footerConnectCta: "Let's connect",
    sysContrastLabel: "High contrast",
    sysContrastShort: "Contrast",
    trackProj: "01 PROJ",
    trackPers: "02 PERS",
    trackExp: "03 EXP",
    trackStack: "04 STCK",
    trackBonus: "05 BNS",
    preloaderAria: "Initial boot screen",
    brandHomeAria: "Enzo Núñez — Go to top",
    mainNavAria: "Main navigation",
    mobileNavAria: "Mobile navigation",
    menuOpenAria: "Open menu",
    menuCloseAria: "Close menu",
    telemetryAria: "Section progress",
    subpipsAria: "Featured projects 1 to 5",
    trackJumpProj: "Jump to Projects",
    trackJumpPers: "Jump to Persona",
    trackJumpExp: "Jump to Experience",
    trackJumpStack: "Jump to Tools",
    trackJumpBonus: "Jump to Bonus",
    footerConnectAria: "Let's connect on LinkedIn",
    sysDockAria: "Language and accessibility controls",
    sysFabAria: "Open language and high-contrast options"
  }
};

export const EXPERIENCE_I18N = {
  es: {
    falabella: {
      company: "Banco Falabella",
      meta: "Digital Product Onsite · May ‘26 - Actualidad",
      paragraphs: [
        "En progreso..."
      ]
    },
    tucango: {
      company: "Tucango",
      meta: "Diseñador Web · Feb ‘24 - May ‘26",
      paragraphs: [
        "Agencia de marketing del sur de Chile, trabajo 100% remoto diseñando sitios web únicos para PYMES de la región.",
        "Mi enfoque está en crear experiencias a medida, donde ningún proyecto es igual: desde webs corporativas hasta ecommerce con flujos de compra optimizados bajo mejores prácticas de UX.",
        "Además, apoyo con gráficas para redes sociales, asegurando coherencia entre lo digital y la identidad de cada marca. Disfruto ser el partner que lleva la voz del usuario al corazón de cada negocio local."
      ]
    },
    altafid: {
      company: "Altafid (Fintech)",
      meta: "Diseñador UX/UI · Jun ‘22 - Sep ‘23",
      paragraphs: [
        "Lideré iniciativas de diseño para una plataforma TAMP (gestión de activos) que supera lo tradicional. Trabajé desde la investigación hasta prototipos animados, siempre alineando experiencia de usuario y objetivos de negocio.",
        "Gestioné el QA con equipos remotos (China) y aporté con conocimientos frontend (HTML/CSS/JS) para mejorar eficiencia. Además, asumí liderazgo temporal del equipo UX/UI, optimizando procesos y comunicación interna."
      ]
    },
    tekpro: {
      company: "Tekpro Ecommerce",
      meta: "Diseñador UX/UI · Jun ‘20 - Jun ‘22",
      paragraphs: [
        "Lideré el diseño visual y la experiencia de usuario para marcas reconocidas como The House of Marley, Kitchen Center y Bazhars, creando sitios atractivos, intuitivos y enfocados en la conversión.",
        "Trabajé junto a equipos multidisciplinarios (desarrolladores y marketing), integrando creatividad y estrategia. Aporté también con conocimientos de frontend para asegurar diseños viables, ágiles y escalables."
      ]
    },
    jvd: {
      company: "JVD Estudio",
      meta: "Diseñador Gráfico · Feb ‘20 - Jun ‘20",
      paragraphs: [
        "Estudio especializado en diseño de packaging y branding para grandes marcas de consumo masivo. Tuve la oportunidad de trabajar en proyectos para marcas reconocidas a nivel nacional e internacional como Nestlé, Colún, Cachantun, Lider, entre otras.",
        "Participé activamente en el diseño de empaques, piezas gráficas para puntos de venta y adaptaciones de identidad visual, aplicando principios de diseño estratégico que equilibran impacto en góndola y funcionalidad."
      ]
    }
  },
  en: {
    falabella: {
      company: "Banco Falabella",
      meta: "Digital Product Onsite · May ‘26 - Present",
      paragraphs: [
        "In progress..."
      ]
    },
    tucango: {
      company: "Tucango",
      meta: "Web Designer · Feb ‘24 - May ‘26",
      paragraphs: [
        "Marketing agency from southern Chile, working 100% remotely designing tailored websites for regional SMBs.",
        "My focus is crafting bespoke experiences where no two projects look alike — from corporate sites to e-commerce stores with checkout flows optimized using UX best practices.",
        "I also support social media graphics to maintain coherence between digital products and brand identity, acting as the partner who puts the user's voice at the heart of each local business."
      ]
    },
    altafid: {
      company: "Altafid (Fintech)",
      meta: "UX/UI Designer · Jun ‘22 - Sep ‘23",
      paragraphs: [
        "Led design initiatives for a TAMP (asset management) platform going beyond traditional wealth tools — working end-to-end from research to animated prototypes, aligning UX and business goals.",
        "Coordinated design QA with remote engineering teams (China) and contributed frontend knowledge (HTML/CSS/JS) to speed delivery. Also stepped in as interim UX/UI team lead, streamlining processes and internal communication."
      ]
    },
    tekpro: {
      company: "Tekpro Ecommerce",
      meta: "UX/UI Designer · Jun ‘20 - Jun ‘22",
      paragraphs: [
        "Led visual design and user experience for recognized retail brands including The House of Marley, Kitchen Center, and Bazhars — building attractive, intuitive, conversion-driven storefronts.",
        "Collaborated closely with multidisciplinary dev and marketing teams, blending craft with strategy and frontend fluency to deliver feasible, agile, scalable designs."
      ]
    },
    jvd: {
      company: "JVD Estudio",
      meta: "Graphic Designer · Feb ‘20 - Jun ‘20",
      paragraphs: [
        "Branding and packaging studio serving major consumer goods brands including Nestlé, Colún, Cachantun, Lider, and others.",
        "Contributed to packaging design, point-of-sale graphics, and visual identity rollouts using strategic design principles balancing shelf impact and production functionality."
      ]
    }
  }
};

let currentLang = "es";

export function getLang() {
  return currentLang;
}

export function getExperienceItem(key) {
  const dict = EXPERIENCE_I18N[currentLang] || EXPERIENCE_I18N.es;
  return dict[key] || EXPERIENCE_I18N.es[key];
}

export function applyLanguage(lang, { notify = true } = {}) {
  const next = lang === "en" ? "en" : "es";
  currentLang = next;
  const dict = I18N_DICT[next];

  document.documentElement.lang = next;
  document.title = dict.pageTitle;
  try {
    localStorage.setItem("portfolio_lang", next);
  } catch {
    // Ignore storage errors in private mode
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (key && dict[key] !== undefined) {
      if (el._scrambleRaf) {
        cancelAnimationFrame(el._scrambleRaf);
        el._scrambleRaf = 0;
      }
      el.textContent = dict[key];
      if (el.hasAttribute("data-scramble") || el.dataset.scrambleText !== undefined) {
        el.dataset.scrambleText = dict[key];
        el.setAttribute("aria-label", dict[key]);
      }
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (key && dict[key] !== undefined) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  // Manifesto needs special re-split preservation so scroll-fill stays synced
  const manifesto = document.getElementById("personaManifesto");
  if (manifesto) {
    manifesto.setAttribute("aria-label", dict.manifestoAria);
    manifesto.innerHTML = dict.manifestoHtml;
    delete manifesto.dataset.splitDone;
  }

  // Sync pressed state on all ES / EN toggle buttons (floating dock + mobile drawer)
  document.querySelectorAll("[data-lang-set]").forEach((btn) => {
    const active = btn.dataset.langSet === next;
    btn.setAttribute("aria-pressed", String(active));
  });

  if (notify) {
    window.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang: next } }));
  }
}

export function initLanguage() {
  let saved = "es";
  try {
    saved = localStorage.getItem("portfolio_lang") === "en" ? "en" : "es";
  } catch {
    saved = "es";
  }
  applyLanguage(saved, { notify: false });
  return saved;
}
