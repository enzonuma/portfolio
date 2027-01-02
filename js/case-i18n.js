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
    crumbPre: "proyecto",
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
    stageContext: "Contexto",
    stageProblem: "Problemática",
    stageResearch: "Investigación",
    stageDefinition: "Definición",
    stagePrototyping: "Prototipado",
    stageConclusions: "Conclusiones",
    swipeScreens: "Desliza las pantallas →",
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
    footerUpAria: "Volver arriba",
    footerMonument: "Conversemos!",
    footerLead:
      "Si te gustó mi trabajo y/o perfil, cuéntame qué desafío tiene tu producto o equipo y veamos cómo resolverlo juntos.",
    footerBookCta: "Agendemos ese café",
    footerConnectCta: "Conectemos",
    footerConnectAria: "Conectemos en LinkedIn",
    brandHomeAria: "Enzo Núñez — Volver al inicio",
    caseNavAria: "Navegación de casos",
    altafidRolesAria: "Fases por rol de Altafid",
    lightboxAria: "Vista ampliada de pantalla",
    lightboxPrevAria: "Imagen anterior",
    lightboxNextAria: "Imagen siguiente",
    sysDockAria: "Controles de idioma y accesibilidad",
    sysFabAria: "Abrir opciones de idioma y alto contraste",
    sysContrastShort: "Contraste"
  },
  en: {
    skipLink: "Skip to case study",
    backHomeHeader: "back home",
    navCta: "coffee & chat",
    crumbProjectPre: "project",
    crumbPre: "project",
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
    stageContext: "Context",
    stageProblem: "Problem",
    stageResearch: "Research",
    stageDefinition: "Definition",
    stagePrototyping: "Prototyping",
    stageConclusions: "Conclusions",
    swipeScreens: "Swipe screens →",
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
    footerUpAria: "Back to top",
    footerMonument: "Let's talk!",
    footerLead:
      "If you liked my work or profile, tell me about the challenge your product or team is facing and let's solve it together.",
    footerBookCta: "Book that coffee",
    footerConnectCta: "Let's connect",
    footerConnectAria: "Let's connect on LinkedIn",
    brandHomeAria: "Enzo Núñez — Back to home",
    caseNavAria: "Case study navigation",
    altafidRolesAria: "Altafid role phases",
    lightboxAria: "Expanded screen preview",
    lightboxPrevAria: "Previous image",
    lightboxNextAria: "Next image",
    sysDockAria: "Language and accessibility controls",
    sysFabAria: "Open language and high-contrast options",
    sysContrastShort: "Contrast"
  }
};

const CASES = {
  tecnosur: {
    es: {
      pageTitle: "Tecnosur — Caso de estudio | Enzo Núñez",
      crumbMain: "01 DE 05",
      typeVal: "Rediseño de plataforma web",
      scopeVal: "Propuesta UX · Mobile First",
      role1: "Investigación UX",
      role2: "Arquitectura de información",
      role3: "Diseño UX/UI",
      role4: "Prototipado",

      f2Chip1: "Inventario sin sincronizar",
      f2Chip2: "Incertidumbre en usados",
      f2Chip3: "Dos públicos opuestos",
      f2Chip4: "Fricción en celular",

      c1Subhead: "Una automotora del sur con una web detenida en el tiempo",
      c1Prose1:
        "Tecnosur es una automotora de Valdivia con una ventaja competitiva clara que su página web anterior no sabía demostrar: vende tanto autos usados como vehículos nuevos, reuniendo concesiones de marcas chinas junto a fabricantes tradicionales y líneas comerciales. Sin embargo, el sitio tenía una interfaz abandonada que no funcionaba ni como vitrina ni como canal comercial: los modelos publicados no coincidían con el inventario real en patio, los flujos estaban desordenados y la web ni siquiera ofrecía un camino pensado para convertir ni incentivar el contacto con un asesor.",
      c1Prose2:
        "Cuando recibí el encargo en Tucango, decidí trabajar el diseño desde la raíz antes de pensar en banners llamativos. Al estar a cargo de forma individual del rol de diseño, el desafío era construir una propuesta capaz de justificar cada decisión funcional con datos de mercado, necesidades reales del sur y límites técnicos concretos.",

      c2Subhead: "Reducir la desconfianza antes de pisar la sucursal",
      c2Prose1:
        "A diferencia de comprar en un marketplace informal como Facebook o Mercado Libre —donde elegir un auto usado suele sentirse como una lotería—, acudir a una concesionaria busca eliminar esa incertidumbre: las personas confían en que la automotora ya validó que el vehículo está en condiciones reales para el uso que necesitan. El desafío de la web era respaldar esa confianza antes de que el cliente decidiera contactar o viajar a la sucursal.",
      c2Prose2:
        "Al mismo tiempo, el público de Tecnosur se dividía en dos perfiles con urgencias distintas: quienes evalúan un cero kilómetros frente a quienes buscan un seminuevo acorde a su presupuesto. Y aunque en Chile las compras de alto valor suelen concretarse desde escritorio, las personas que buscan respaldo en una concesionaria investigan y comparan opciones en sus ratos libres, principalmente desde el celular.",
      c2Quote:
        "“Tomar lo que ya funciona en el mercado y decidir con criterio qué entra en esta etapa y qué espera.”",

      c3Subhead1: "Datos del mercado 2025 y reseñas reales de clientes",
      c3Prose1:
        "Para entender qué buscaba el público local, revisé las reseñas de Google de Tecnosur y las crucé con estudios nacionales de CADEM, Autofact, CAVEM, La Tercera y RCParts. El hallazgo más potente de las reseñas ni siquiera hablaba de los autos: lo que más se repetía era la cercanía al atender. La gente se sentía acompañada durante la compra e incluso la venta. La pista era clara: el sitio no podía sonar como un catálogo frío, sino trasladar ese trato humano al mundo digital.",
      stat1Label: "Vehículos nuevos matriculados en el 1er semestre 2025",
      stat1Src: "Mercado CL · 2025",
      stat2Label: "Vehículos usados vendidos por cada vehículo nuevo",
      stat2Src: "Fuente: Autofact",
      stat3Label: "Hogares con auto; priorizan consumo y mantenimiento",
      stat3Src: "Fuente: CADEM",
      stat4Label: "Participación de SUV en inscripciones de agosto",
      stat4Src: "Fuente: CAVEM",
      c3Prose2:
        "El auto dejó de verse como símbolo de estatus para convertirse en una herramienta funcional de uso diario —en el sur pesa especialmente que sea “carne de perro”, resistente a la lluvia, al ripio y a trayectos largos—.",
      c3Subhead2: "Referentes nacionales e internacionales",
      c3Prose3:
        "Analicé actores locales (Kavak, Bruno Fritsch, Salazar Israel, Derco, Mercado Libre, Chileautos y Yapo) y referentes internacionales (CarMax, Cars.com, Carfax y Edmunds) para definir qué valía la pena adaptar y qué quedaba fuera por viabilidad real:",
      benchLocal: "Nacional",
      benchGlobal: "Internacional · Viabilidad",
      bench1Body:
        "Sitio actualizado, pero con varias fricciones en celular. En vez de asumir que la gente solo busca desde computador, priorizamos el diseño Mobile First para ordenar la información crítica, sobre todo en usados.",
      bench2Body:
        "El mejor ejemplo de claridad en el buscador, categorías y presentación minimalista por vehículo, haciendo legible la información técnica sin abrumar.",
      bench3Body:
        "Destacaba por sus tarjetas en listados de vehículos, fáciles de escanear y comparar según categoría.",
      bench4Body:
        "Estándar máximo en confianza para usados al mostrar información clave como multas, choques o reportes técnicos mediante un servicio externo integrado como widget en el sitio. En Chile depende de proveedores terceros pagos aparte, por lo que quedó fuera de esta primera etapa por alcance técnico.",

      c4Subhead1: "Dos perfiles reales para guiar toda la arquitectura",
      c4Prose1:
        "Con la evidencia del sur definí dos perfiles con prioridades opuestas en presupuesto, pero idénticos en su necesidad de garantía y cero sorpresas ocultas:",
      p1Arch: "Universitaria y aventurera",
      p1Meta: "23 años · Estudiante de Ing. Forestal",
      p1Quote:
        "“Necesito un auto que no me dé problemas en la lluvia y me sirva para ir a la U y salir a explorar los lagos sin quedarme botada.”",
      p1Goal:
        "Primer auto usado confiable, bajo consumo y versátil para clases y salidas a terreno.",
      p1Fear: "Fallas ocultas o gastos imprevistos con presupuesto ajustado.",
      p2Arch: "Profesional familiar · Robustez",
      p2Meta: "45 años · Ing. Acuícola (Gerente Op.)",
      p2Quote:
        "“Necesito un vehículo que sea un tanque en la carretera, seguro para mi familia y que no me deje botado cuando voy a una piscicultura en medio de la nada.”",
      p2Goal:
        "Vehículo robusto (ideal 4×4), amplio para familia de 5 y con respaldo postventa en la región.",
      p2Fear:
        "Poca claridad sobre desempeño en lluvia/ripio y trámites lentos de financiamiento.",
      statsKicker: "/// FACTORES CLAVE AL COMPRAR",
      statsSub: "Nivel de prioridad al elegir su vehículo",
      statPrice: "Precio",
      statFinance: "Financiamiento",
      statModern: "Modernidad",
      statWarranty: "Garantía compra",
      traitGoal: "Objetivo",
      traitFear: "Mayor miedo / fricción",
      c4Connector1:
        "A partir de las necesidades de ambos perfiles —y cruzándolo con el trato cercano que sus clientes ya destacaban en reseñas— definimos la personalidad digital de Tecnosur: una voz experta y confiable, inspiradora con quienes buscan aventura y asertiva con quienes exigen robustez.",
      c4Quote: "“Somos tu vecino experto, porque conocemos el sur.”",
      c4Prose2:
        "¿Y cómo hacemos que ese “vecino experto” cobre vida dentro del sitio web? Partiendo de que el presupuesto es el factor dominante al elegir un auto, tradujimos esa voz en tres pilares que sostienen toda la arquitectura:",
      eq1Title: "Transparencia",
      eq1Desc:
        "Precio todo incluido, financiamiento claro y estado honesto del vehículo sin esperar “letra chica”.",
      eq2Title: "Adaptabilidad",
      eq2Desc:
        "Atajos al vehículo que realmente necesita según marca, presupuesto, tipo o necesidad diaria.",
      eq3Title: "Confianza",
      eq3Desc:
        "Garantías, respaldo técnico en Valdivia y postventa visible desde el primer clic.",

      c5Subhead: "Propuesta diseñada íntegramente Mobile First",
      c5Prose1:
        "Al analizar los referentes detectamos que muchas fichas carecían de jerarquía visual para leer rápido los datos que realmente importan al evaluar un vehículo —como el motor, el año en usados o el tipo de caja de cambio—. Diseñar primero en mobile nos obligó a priorizar y condensar esa información en tarjetas claras dentro de un espacio acotado, asegurando que siempre se muestre primero lo más relevante para el usuario.",
      tabHome: "Inicio",
      tabNavSearch: "Menú & Buscador",
      tabVehicles: "PDP Usado vs. Nuevo",
      tabFlows: "Flujos & Estados",
      tabBranches: "Sucursales",
      pHomeDesc:
        "Recorrido de la página de inicio en su orden real de arriba hacia abajo: portada orientada a resolver con buscador directo, colecciones por necesidad (“Tu Primer Auto”, “4×4”, “SUV Familiar”), acceso por marcas y tipos de vehículo, rangos de precio con entrada para flotas y bloque de respaldo local.",
      capHome1: "Inicio — Portada y buscador",
      capHome2: "Inicio — Seleccionados por necesidad",
      capHome3: "Inicio — Marcas disponibles",
      capHome4: "Inicio — Tipos de vehículo",
      capHome5: "Inicio — Rangos de precio y flotas",
      capHome6: "Inicio — Sucursales, taller y equipo",
      pNavSearchDesc:
        "El menú principal agrupa las grandes categorías y abre un segundo nivel —Encontrar por— ordenado desde la utilidad directa hacia lo general: primero las selecciones de los mejores por uso, luego las marcas y más abajo filtros por tipo de auto. El buscador se dejó intencionalmente fuera del menú porque Encontrar por ya cumple el rol de exploración guiada y así evitamos sobrecargar de opciones al usuario; además mantiene en caché las últimas búsquedas y sugiere las categorías y keywords más consultadas.",
      capNav1: "Menú — Navegación principal",
      capNav2: "Menú — Encontrar por categoría y marca",
      capNav3: "Buscador — Recientes y etiquetas populares",
      pVehiclesDesc:
        "Páginas de detalle de producto (PDP) diferenciadas según el tipo de compra. En autos usados el foco apunta a reducir el miedo: kilometraje, año, dueño único, código ID copiable, sello de revisión experta y la galería Detalles de fachada (Interior / Exterior). En autos nuevos la jerarquía prioriza selector de versión, equipamiento y similares.",
      capUsed1: "PDP Usado — Ficha principal, ID y precio",
      capUsed2: "PDP Usado — Sello experto y especificaciones",
      capUsed3: "PDP Usado — Detalles de fachada",
      capNew1: "PDP Nuevo — Ficha principal y versión",
      capNew2: "PDP Nuevo — Especificaciones por acordeón",
      capNew3: "PDP Nuevo — Tarjetas de similares",
      pFlowsDesc:
        "Dentro del proceso de cotización se incorporó la opción Cambiar vehículo para modificar la selección en medio de la investigación sin perder avance, permitiendo buscar por modelo o código ID junto a “Has visto recientemente”, con estados explícitos de éxito (“Vehículo actualizado”) y error (“Error en el proceso”). Además, el formulario separa desde el inicio Persona natural y Empresa, un patrón consistente con los flujos de agenda de visita, servicio técnico y factibilidad de crédito.",
      capFlow1: "Flujo — Cambiar vehículo (ID, recientes y estados)",
      capFlow2: "Flujo — Cotizar vehículo (Persona / Empresa)",
      capFlow3: "Flujo — Agendar visita en sucursal",
      capFlow4: "Flujo — Agendar servicio técnico (3 pasos)",
      capFlow5: "Flujo — Factibilidad de crédito por RUT",
      pBranchesDesc:
        "Sección dedicada que agrupa las salas de venta y el servicio técnico en Valdivia sobre mapa, con enlaces directos a Google Maps, horarios y teléfonos por sucursal.",
      capBranch1: "Sucursales — Mapa de salas y taller en Valdivia",
      capBranch2: "Sucursales — Direcciones, horarios y teléfonos",

      tagHandover: "/// CAMBIO DE ALCANCE Y TRASPASO",
      c6Handover:
        "En el papel, el enfoque funcional respondía directamente a los hallazgos del sur. En la práctica, los proyectos reales también se deciden por tiempos y prioridades comerciales: el encargo dio un giro completo hacia un sitio más simple, enfocado en vitrina de marketing y rápido de publicar. Por alta carga de trabajo no pude liderar esa segunda etapa y otro diseñador tomó la posta, rescatando partes clave de esta base —como la organización por categorías y marca, y la estructura de información en las tarjetas de vehículos— para el sitio que finalmente salió al aire.",
      c6MetricsTitle: "Qué habría medido si hubiera salido a producción",
      c6MetricsIntro:
        "Como esta propuesta no se publicó con su funcionalidad completa, no existen métricas reales de conversión ni comparación antes/después. El riesgo de diseño se cubrió igualmente desde el inicio reemplazando suposiciones por investigación nacional cruzada, reseñas reales y una arquitectura modular fácil de reutilizar. De haber lanzado esta versión, habría priorizado cuatro señales concretas en orden de impacto:",
      c6Metric1Title: "Confianza en autos usados",
      c6Metric1:
        "Interacción con el sello de revisión experta y la galería <em>Detalles de fachada</em> en usados, y su relación directa con quienes avanzan a cotizar.",
      c6Metric2Title: "Conversión sin fricción",
      c6Metric2:
        "Tasa de finalización del formulario de cotización y uso del flujo <em>Cambiar vehículo</em> (búsqueda por código ID e historial reciente) antes de enviar.",
      c6Metric3Title: "Descubrimiento por necesidad",
      c6Metric3:
        "Uso del buscador directo y las categorías cotidianas (<em>Mejores 4×4</em>, <em>Tu primer auto</em>) frente a la navegación clásica por marca.",
      c6Metric4Title: "Calidad de consultas en Valdivia",
      c6Metric4:
        "Calidad de los contactos recibidos por el equipo de ventas, buscando reducir preguntas repetitivas sobre kilometraje, estado o disponibilidad real.",
      nextLink: "Los Rios Arquitectos"
    },
    en: {
      pageTitle: "Tecnosur — Case Study | Enzo Núñez",
      crumbMain: "01 OF 05",
      typeVal: "Web Platform Redesign",
      scopeVal: "UX Proposal · Mobile First",
      role1: "UX Research",
      role2: "Information Architecture",
      role3: "UX/UI Design",
      role4: "Prototyping",

      f2Chip1: "Out-of-sync inventory",
      f2Chip2: "Used-car uncertainty",
      f2Chip3: "Two opposite audiences",
      f2Chip4: "Mobile friction",

      c1Subhead: "A southern dealership trapped in an outdated website",
      c1Prose1:
        "Tecnosur is an automotive dealership in Valdivia with a clear competitive edge its previous website failed to demonstrate: it sells both used and new vehicles, uniting Chinese brand franchises alongside traditional automakers and commercial lines. Yet the site had a neglected UI that worked neither as a showcase nor as a commercial channel — listed models didn't match yard stock, flows were disorganized, and the website offered no real conversion path or incentive to reach an advisor.",
      c1Prose2:
        "When I took on the brief at Tucango, I started from the ground up instead of leading with promotional banners. As the sole designer on the project, the challenge was justifying every functional choice with national market data, real southern needs, and concrete technical limits.",

      c2Subhead: "Lowering buyer uncertainty before stepping into the showroom",
      c2Prose1:
        "Unlike buying on an informal marketplace such as Facebook or Mercado Libre — where picking a used car feels like a gamble — turning to a dealership is meant to remove that uncertainty: buyers trust the dealer to validate that the vehicle is truly road-ready for their needs. The site's challenge was backing up that promise before asking anyone to reach out or drive to the showroom.",
      c2Prose2:
        "At the same time, Tecnosur's audience split into two groups with distinct urgencies: 0 km buyers versus budget-driven used-car shoppers. And while high-ticket purchases in Chile statistically tend to close on desktop, people seeking dealership support research and compare options in their spare time — mainly on mobile.",
      c2Quote:
        "“Take what already works in the market and decide with judgment what belongs in phase one and what waits.”",

      c3Subhead1: "2025 market data cross-checked with real customer reviews",
      c3Prose1:
        "To understand local expectations, I audited Tecnosur's Google Reviews and cross-referenced them with national studies from CADEM, Autofact, CAVEM, La Tercera, and RCParts. The strongest review finding wasn't even about cars: customers repeatedly praised the warm, supportive service throughout buying and selling. The takeaway was clear — the site couldn't sound like a cold catalog; it had to bring that human guidance online.",
      stat1Label: "New vehicles registered in H1 2025",
      stat1Src: "Chile Market · 2025",
      stat2Label: "Used cars sold for every 1 new vehicle",
      stat2Src: "Source: Autofact",
      stat3Label: "Households owning a car; fuel & maintenance come first",
      stat3Src: "Source: CADEM",
      stat4Label: "SUV share of August vehicle registrations",
      stat4Src: "Source: CAVEM",
      c3Prose2:
        "Cars shifted from status symbols to everyday functional tools — especially in southern Chile, where shoppers look for a rugged workhorse built for rain, gravel roads, and long regional commutes.",
      c3Subhead2: "National & international benchmarks",
      c3Prose3:
        "I audited local competitors (Kavak, Bruno Fritsch, Salazar Israel, Derco, Mercado Libre, Chileautos, Yapo) and global leaders (CarMax, Cars.com, Carfax, Edmunds) to decide what to adapt and what to defer based on technical feasibility:",
      benchLocal: "Local",
      benchGlobal: "Global · Feasibility",
      bench1Body:
        "Modern desktop presence, but noticeable mobile friction. Rather than assuming desktop-only browsing, we prioritized Mobile First to organize critical specs, especially for used cars.",
      bench2Body:
        "Best-in-class search clarity, need-based categories, and minimalist vehicle presentation that makes technical specs readable without overwhelm.",
      bench3Body:
        "Stood out for scannable listing cards that made comparing vehicles across categories effortless.",
      bench4Body:
        "Gold standard in used-car trust by surfacing key records like fines, accidents, and technical reports through an embedded third-party widget. In Chile those records rely on paid external providers, so it was deferred from phase one for technical scope.",

      c4Subhead1: "Two real southern profiles guiding the entire architecture",
      c4Prose1:
        "Grounded in regional research, I defined two personas with opposite budget priorities yet identical demands for warranty and zero hidden surprises:",
      p1Arch: "University student & explorer",
      p1Meta: "23 y/o · Forestry Engineering student",
      p1Quote:
        "“I need a car that won't give me trouble in the rain, gets me to campus, and lets me explore the lakes without leaving me stranded.”",
      p1Goal:
        "Reliable first used car with low fuel/maintenance costs for campus and field trips.",
      p1Fear: "Hidden mechanical faults or surprise repairs on a tight budget.",
      p2Arch: "Family professional · Ruggedness",
      p2Meta: "45 y/o · Aquaculture Engineer (Ops Manager)",
      p2Quote:
        "“I need a vehicle that's a tank on the highway, safe for my family, and won't break down when driving to a fish farm in the middle of nowhere.”",
      p2Goal:
        "Sturdy 4×4 with room for a family of 5 and trusted after-sales service in the region.",
      p2Fear:
        "Unclear real-world performance in rain/gravel and slow financing bureaucracy.",
      statsKicker: "/// KEY BUYING FACTORS",
      statsSub: "Priority level when choosing their vehicle",
      statPrice: "Price",
      statFinance: "Financing",
      statModern: "Modernity",
      statWarranty: "Purchase warranty",
      traitGoal: "Goal",
      traitFear: "Core fear / friction",
      c4Connector1:
        "From both profiles' needs — crossed with the warm service customers already praised in reviews — we shaped Tecnosur's digital personality: a trusted expert voice, inspiring for explorers and assertive for ruggedness seekers.",
      c4Quote: "“We're your expert neighbor, because we know the south.”",
      c4Prose2:
        "And how do we bring that “expert neighbor” to life on the website? Starting from budget as the dominant driver when buying a car, we translated that voice into three architectural pillars:",
      eq1Title: "Transparency",
      eq1Desc:
        "All-in pricing, clear financing, and honest vehicle condition with zero fine-print surprises.",
      eq2Title: "Adaptability",
      eq2Desc:
        "Shortcuts to the right vehicle by brand, budget, body type, or everyday use case.",
      eq3Title: "Trust",
      eq3Desc:
        "Warranties, certified inspection, and Valdivia after-sales support visible from click one.",

      c5Subhead: "Designed 100% Mobile First",
      c5Prose1:
        "Auditing competitors revealed that most vehicle pages lacked visual hierarchy for scanning the data buyers actually look for — such as engine size, year on used cars, or transmission type. Designing Mobile First forced us to prioritize and condense those specs into clear cards within a tight viewport, ensuring the most relevant information always surfaces first.",
      tabHome: "Home",
      tabNavSearch: "Menu & Search",
      tabVehicles: "Used vs. New PDP",
      tabFlows: "Flows & States",
      tabBranches: "Branches",
      pHomeDesc:
        "Full homepage walkthrough in exact top-to-bottom order: task-first hero with direct search, curated need-based collections (“Your First Car”, “4×4”, “Family SUV”), brand and body-type shortcuts, price tiers with fleet entry, and local trust anchors.",
      capHome1: "Home — Hero & direct search",
      capHome2: "Home — Curated by need",
      capHome3: "Home — Available brands",
      capHome4: "Home — Vehicle body types",
      capHome5: "Home — Price tiers & fleets",
      capHome6: "Home — Branches, workshop & team",
      pNavSearchDesc:
        "The main menu groups top-level categories and opens a second level — Find by — ordered from direct user utility to general browsing: curated “best of” collections first, then brands, and body-type filters below. Search was intentionally kept outside the menu since Find by already handles guided discovery without overwhelming the user, while keeping a cache of recent queries alongside the most searched categories and keywords.",
      capNav1: "Menu — Main navigation",
      capNav2: "Menu — Find by category & brand",
      capNav3: "Search — Recent & popular tags",
      pVehiclesDesc:
        "Product Detail Pages (PDPs) tailored to each purchase type. Used-car PDPs focus on eliminating fear: mileage, year, single-owner badge, copyable ID, expert inspection seal, and the Cosmetic Details gallery (Interior / Exterior). New-car PDPs highlight trim selectors, equipment, and similar models.",
      capUsed1: "Used PDP — Header, ID & pricing",
      capUsed2: "Used PDP — Expert seal & specs",
      capUsed3: "Used PDP — Cosmetic Details gallery",
      capNew1: "New PDP — Header & trim selectors",
      capNew2: "New PDP — Collapsible spec accordions",
      capNew3: "New PDP — Similar vehicle cards",
      pFlowsDesc:
        "Within the vehicle quote process, Switch Vehicle lets shoppers change their selected model mid-research without losing progress — searching by model or SKU ID alongside “Recently viewed” with explicit success (“Vehicle updated”) and error (“Process error”) feedback. The quote form also splits Individual and Company upfront, matching the showroom visit, technical service, and credit eligibility flows.",
      capFlow1: "Flow — Switch Vehicle (ID, recents & states)",
      capFlow2: "Flow — Quote Vehicle (Individual / Company)",
      capFlow3: "Flow — Book Showroom Visit",
      capFlow4: "Flow — Book Technical Service (3 steps)",
      capFlow5: "Flow — Credit Eligibility by RUT",
      pBranchesDesc:
        "Dedicated branches section mapping Valdivia showrooms and technical service centers with direct Google Maps links, schedules, and phone numbers.",
      capBranch1: "Branches — Valdivia showrooms & workshop map",
      capBranch2: "Branches — Addresses, hours & phones",

      tagHandover: "/// SCOPE CHANGE & HANDOVER",
      c6Handover:
        "On paper, the functional architecture answered every southern research insight. In practice, real projects are also shaped by timelines and commercial priorities: the brief pivoted toward a simpler marketing showcase that could ship faster. Due to heavy workload I couldn't lead phase two, so another designer took over and carried forward core parts of this foundation — including category/brand grouping and vehicle card hierarchy — into the live site.",
      c6MetricsTitle: "What I would have measured in production",
      c6MetricsIntro:
        "Because this full proposal was not shipped with all its features, there are no live conversion metrics or before/after benchmarks. Design risk was still mitigated upfront through cross-checked national data, real customer reviews, and a modular structure easy to reuse. Had this version launched, I would have prioritized four concrete signals by impact:",
      c6Metric1Title: "Used-car buyer trust",
      c6Metric1:
        "Engagement with the expert-inspection seal and <em>Cosmetic Details</em> gallery on used cars, and its direct correlation with quote starts.",
      c6Metric2Title: "Frictionless conversion",
      c6Metric2:
        "Quote form completion rate and usage of the <em>Switch Vehicle</em> flow (SKU ID search and recent history) prior to submission.",
      c6Metric3Title: "Need-based discovery",
      c6Metric3:
        "Usage of direct search and everyday collections (<em>Best 4×4</em>, <em>Your First Car</em>) versus classic brand navigation.",
      c6Metric4Title: "Lead quality in Valdivia",
      c6Metric4:
        "Quality of sales inquiries received by the team, aiming to cut repetitive questions about mileage, real condition, or yard availability.",
      nextLink: "Los Rios Arquitectos"
    }
  },

  "los-rios": {
    es: {
      pageTitle: "Los Rios Arquitectos — Caso de estudio | Enzo Núñez",
      crumbMain: "02 DE 05",
      typeVal: "Re-diseño Plataforma",
      role1: "Diseño UX/UI",
      role2: "Arquitectura de información",
      role3: "Diseño UI Kit",
      role4: "Testing",

      c1Subhead: "Plataforma de Gestión para Cliente y Baja Familiaridad Digital",
      c1Prose:
        "El diseño obsoleto y la arquitectura compleja impedían el objetivo dual: eficiencia para el usuario y clara invitación a la actualización de planes (Upgrade).",
      c1Cap1: "Estado previo de la plataforma",
      c1Cap2: "Flujos con fricción visual y ambigüedad",
      c1Cap3: "Reuniones y pagos fragmentados",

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

      c3StatLabel: "de usuarios usan Desktop",
      c3StatSrc: "Prioridad estructural",
      c3Stat2Label: "paso explícito para solicitar Upgrade de plan",
      c3Stat2Src: "Flujo simplificado",
      c3StatNote:
        "La solución se construyó sobre la base de un UI Kit creado a partir del rediseño web para asegurar la consistencia y acelerar la entrega. La estructura de información se optimizó para desktop.",
      c3Subhead: "Wireframes",
      c3Prose:
        "Los wireframes se enfocaron en la jerarquía del contenido y en la simplificación del proceso de Upgrade de tres a un solo paso explícito.",

      c4Quote: "Ahora la plataforma es un “Tablero de Control” de la casa de tus sueños",
      c4Prose:
        "El resultado final fue una plataforma con jerarquía de acciones bien definida, garantizando el acceso claro a la información y una interfaz responsiva, cumpliendo con las prioridades de accesibilidad y claridad.",
      c4Desk1: "Página principal — resumen del proyecto",
      c4Desk2: "Etapas del plan e invitación a Upgrade",
      c4Desk3: "Visitas contratadas y minutas",
      c4Desk4: "Servicios entregados y upgrade contextual",
      c4Desk5: "Pagos, facturas y datos de construcción",
      c4Desk6: "Modal actualización de planes",
      c4Desk7: "Modal actualización de visitas",
      c4Mob1: "Página principal — resumen",
      c4Mob2: "Etapas y reuniones",
      c4Mob3: "Servicios entregados",
      c4Mob4: "Pagos y construcción",
      c4Mob5: "Modal detalle de reunión",
      c4Mob6: "Modal estado de pago",
      c4Mob7: "Modal alerta de deuda",
      c4Mob8: "Modal cuota pendiente",
      c4Mob9: "Modal actualización de plan",
      c4Mob10: "Modal actualización de visitas",
      c4Ui1: "UI Kit — paleta, botones e inputs",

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
      prevLink: "Tecnosur",
      nextLink: "Altafid"
    },
    en: {
      pageTitle: "Los Rios Arquitectos — Case Study | Enzo Núñez",
      crumbMain: "02 OF 05",
      typeVal: "Platform Redesign",
      role1: "UX/UI Design",
      role2: "Information Architecture",
      role3: "UI Kit Design",
      role4: "Testing",

      c1Subhead: "Client Management Platform & Low Digital Familiarity",
      c1Prose:
        "An outdated design and tangled architecture stood in the way of a dual goal: daily efficiency for clients and a clear invitation to upgrade their plan.",
      c1Cap1: "Previous state of the platform",
      c1Cap2: "Workflows with visual friction and ambiguity",
      c1Cap3: "Fragmented meetings and payment history",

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

      c3StatLabel: "of users browse on Desktop",
      c3StatSrc: "Structural priority",
      c3Stat2Label: "explicit step to request a plan Upgrade",
      c3Stat2Src: "Simplified flow",
      c3StatNote:
        "The solution was built upon a UI Kit created from the web redesign to ensure consistency and speed up delivery. Information architecture was prioritized for desktop usage.",
      c3Subhead: "Wireframes",
      c3Prose:
        "Wireframes focused on content hierarchy and simplifying the plan Upgrade flow from three steps down to a single explicit action.",

      c4Quote: "Now the platform works as a “Control Dashboard” for your dream home",
      c4Prose:
        "The final outcome was a platform with a well-defined action hierarchy, guaranteeing clear access to project information and a responsive interface aligned with accessibility and clarity priorities.",
      c4Desk1: "Main dashboard — project overview",
      c4Desk2: "Plan stages & contextual Upgrade",
      c4Desk3: "Site visits & meeting notes",
      c4Desk4: "Delivered services & upgrade prompt",
      c4Desk5: "Payments, invoices & construction data",
      c4Desk6: "Plan upgrade modal",
      c4Desk7: "Site visits upgrade modal",
      c4Mob1: "Main view — overview",
      c4Mob2: "Stages & meetings",
      c4Mob3: "Delivered services",
      c4Mob4: "Payments & construction",
      c4Mob5: "Meeting notes modal",
      c4Mob6: "Payment status modal",
      c4Mob7: "Balance due alert modal",
      c4Mob8: "Pending installment modal",
      c4Mob9: "Plan upgrade modal",
      c4Mob10: "Site visits upgrade modal",
      c4Ui1: "UI Kit — palette, buttons & inputs",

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
      c5Cap5: "Contract review",
      c5Cap6: "Pre-signature comments",
      c5Conclusion:
        "The result wasn't just an aesthetic refresh — it was a platform that turned everyday clarity into a clear business opportunity.",
      prevLink: "Tecnosur",
      nextLink: "Altafid"
    }
  },

  altafid: {
    es: {
      pageTitle: "Altafid — Caso de estudio | Enzo Núñez",
      crumbMain: "03 DE 05",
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
      crumbMain: "03 OF 05",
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
      crumbMain: "04 DE 05",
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
      crumbMain: "04 OF 05",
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
      crumbMain: "05 DE 05",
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
      crumbMain: "05 OF 05",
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
