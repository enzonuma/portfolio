/* ==========================================================================
   V3 HOME CONTROLLER (v4.1)
   - Interactive ASCII Portrait Hero
   - Continuous Pixel-Exact SVG HUD Folders (zero broken lines!)
   - Pinned 4-Step Projects Scroll + Click + Preview Peek Sync (800ms Gentle)
   - Free-Floating Draggable HUD Windows in Persona
   - PS1/2000s Experience Arcade Selector + Mobile Menu + Contact Form
   ========================================================================== */

import { projectsData } from "./data.js";
import { initAsciiHero } from "./ascii-hero.js";
import { initDraggableWindows, triggerFlash, prefersReduced } from "./windows.js";
import { initLanguage, getExperienceItem } from "./i18n.js";
import { initAccessibilityDock } from "./a11y.js";
import { initLookAt3D } from "./lookat-3d.js";
import { scrambleText } from "./pixel-transition.js";
import {
  initPreloader,
  initSmoothScroll,
  initScrollProgress,
  initGsapMotion,
  getLenis,
  smoothScrollTo,
  scrollToProjectIndex,
  isInPinnedProjects
} from "./motion.js";

let activeProjectIdx = 0;
let activeExpKey = "falabella";
let morphRaf = 0;

/**
 * Computes pixel-exact continuous SVG outline & 4 glowing L-corner accents
 * matching Figma `projects-section-already-scrolled.png` and `projects-section-end-scroll.png`.
 */
function drawHudFolderGeometry(box, svg, hasBottomNotch) {
  if (!box || !svg) return;
  const w = Math.round(box.clientWidth);
  const h = Math.round(box.clientHeight);
  if (w < 60 || h < 44) return;

  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

  const t = 1;
  const tabW = 100;
  const slope = 18;
  const tabH = 24;
  const r = 6;

  let outline =
    `M ${t} ${t + r}` +
    ` Q ${t} ${t} ${t + r} ${t}` +
    ` L ${tabW - 3} ${t}` +
    ` Q ${tabW + 1} ${t} ${tabW + 3} ${t + 3}` +
    ` L ${tabW + slope - 3} ${tabH - 3}` +
    ` Q ${tabW + slope} ${tabH} ${tabW + slope + 4} ${tabH}` +
    ` L ${w - t - r} ${tabH}` +
    ` Q ${w - t} ${tabH} ${w - t} ${tabH + r}` +
    ` L ${w - t} ${h - t - r}` +
    ` Q ${w - t} ${h - t} ${w - t - r} ${h - t}`;

  if (hasBottomNotch && h > tabH * 2 + 12) {
    outline +=
      ` L ${tabW + slope + 4} ${h - t}` +
      ` Q ${tabW + slope} ${h - t} ${tabW + slope - 3} ${h - t - 3}` +
      ` L ${tabW + 3} ${h - tabH + 3}` +
      ` Q ${tabW + 1} ${h - tabH} ${tabW - 3} ${h - tabH}` +
      ` L ${t + r} ${h - tabH}` +
      ` Q ${t} ${h - tabH} ${t} ${h - tabH - r} Z`;
  } else {
    outline +=
      ` L ${t + r} ${h - t}` +
      ` Q ${t} ${h - t} ${t} ${h - t - r} Z`;
  }

  const strokePath = svg.querySelector(".hud-folder__stroke");
  if (strokePath) strokePath.setAttribute("d", outline);

  const leg = 26;
  const tl = svg.querySelector('[data-accent="tl"]');
  const tr = svg.querySelector('[data-accent="tr"]');
  const bl = svg.querySelector('[data-accent="bl"]');
  const br = svg.querySelector('[data-accent="br"]');

  if (tl) tl.setAttribute("d", `M ${t} ${tabH + 4} L ${t} ${t + r} Q ${t} ${t} ${t + r} ${t} L ${leg + 4} ${t}`);
  if (tr) tr.setAttribute("d", `M ${w - leg - 4} ${tabH} L ${w - t - r} ${tabH} Q ${w - t} ${tabH} ${w - t} ${tabH + r} L ${w - t} ${tabH + leg + 4}`);
  if (bl) {
    const by = hasBottomNotch ? h - tabH : h - t;
    bl.setAttribute("d", `M ${t} ${by - leg} L ${t} ${by - r} Q ${t} ${by} ${t + r} ${by} L ${leg + 4} ${by}`);
  }
  if (br) br.setAttribute("d", `M ${w - leg - 4} ${h - t} L ${w - t - r} ${h - t} Q ${w - t} ${h - t} ${w - t} ${h - t - r} L ${w - t} ${h - t - leg}`);
}

function renderFolderSVG(folder, idx, total) {
  const box = folder.querySelector(".hud-folder__box");
  const svg = folder.querySelector(".hud-folder__svg");
  const isActive = folder.classList.contains("is-active");
  const hasBottomNotch = isActive || idx < total - 1;
  drawHudFolderGeometry(box, svg, hasBottomNotch);
}

function syncAllFolderSVGs() {
  const folders = Array.from(document.querySelectorAll(".hud-folder"));
  folders.forEach((folder, idx) => renderFolderSVG(folder, idx, folders.length));

  // Also sync every Mobile HUD Card folder silhouette (exact match to new-card-mobile.png!)
  document.querySelectorAll(".mobile-hud-card__folder").forEach((box) => {
    const svg = box.querySelector(".mobile-hud-card__svg");
    drawHudFolderGeometry(box, svg, true);
  });
}

function animateFolderSVGsDuringTransition(durationMs = 860) {
  if (morphRaf) cancelAnimationFrame(morphRaf);
  const start = performance.now();
  const tick = (now) => {
    syncAllFolderSVGs();
    if (now - start < durationMs) {
      morphRaf = requestAnimationFrame(tick);
    } else {
      morphRaf = 0;
    }
  };
  morphRaf = requestAnimationFrame(tick);
}

function initFolderSVGObserver() {
  const folders = Array.from(document.querySelectorAll(".hud-folder"));
  const mobileFolders = Array.from(document.querySelectorAll(".mobile-hud-card__folder"));
  if (!folders.length && !mobileFolders.length) return;

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => syncAllFolderSVGs());
    folders.forEach((f) => {
      const box = f.querySelector(".hud-folder__box");
      if (box) ro.observe(box);
    });
    mobileFolders.forEach((box) => ro.observe(box));
  }
  window.addEventListener("resize", syncAllFolderSVGs, { passive: true });
  syncAllFolderSVGs();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllFolderSVGs);
  }
}

function updateProjectUI(idx) {
  if (idx < 0 || idx >= projectsData.length) return;
  activeProjectIdx = idx;

  // 1. Update Left Folder Accordion
  document.querySelectorAll(".hud-folder").forEach((folder, i) => {
    const active = i === idx;
    folder.classList.toggle("is-active", active);
    const trigger = folder.querySelector(".hud-folder__trigger");
    if (trigger) trigger.setAttribute("aria-expanded", String(active));
  });

  // Smoothly keep continuous SVG outline synced across the 800ms Gentle expand/collapse
  animateFolderSVGsDuringTransition(prefersReduced() ? 40 : 880);

  // 2. Update Right 3-Slot Preview Stage (prev / active / next / far)
  document.querySelectorAll(".preview-card").forEach((card, i) => {
    let slot = "far-down";
    if (i === idx) slot = "active";
    else if (i === idx - 1) slot = "prev";
    else if (i === idx + 1) slot = "next";
    else if (i < idx - 1) slot = "far-up";
    card.dataset.slot = slot;
    card.setAttribute("aria-current", i === idx ? "true" : "false");
  });

  // 3. End-of-scroll link ("sobre mi persona") visible on last project
  const endLink = document.getElementById("projectsEndLink");
  if (endLink) {
    endLink.classList.toggle("is-visible", idx === projectsData.length - 1);
  }

  // 4. Sync right-side Telemetry Track project sub-pips (1..4)
  const telemetryTrack = document.getElementById("hudTelemetryTrack");
  const inProjects = telemetryTrack ? telemetryTrack.classList.contains("is-in-projects") : false;
  document.querySelectorAll(".hud-telemetry__pip[data-proj-pip]").forEach((pip) => {
    const pIdx = Number(pip.dataset.projPip);
    const active = pIdx === idx;
    pip.classList.toggle("is-active", active);
    pip.setAttribute("aria-current", inProjects && active ? "true" : "false");
  });
}

function jumpToProject(idx) {
  updateProjectUI(idx);
  if (window.innerWidth >= 960 && !prefersReduced()) {
    scrollToProjectIndex(idx);
  }
}

function initProjectsInteractions() {
  initFolderSVGObserver();
  updateProjectUI(0);

  // Clicking a folder selects & scrolls to that pinned project beat
  document.querySelectorAll(".hud-folder__trigger").forEach((btn, idx) => {
    btn.addEventListener("click", () => jumpToProject(idx));
  });

  // Clicking right-side Telemetry sub-pips jumps straight to that pinned project
  document.querySelectorAll(".hud-telemetry__pip[data-proj-pip]").forEach((pip) => {
    pip.addEventListener("click", () => {
      const idx = Number(pip.dataset.projPip);
      if (Number.isFinite(idx)) jumpToProject(idx);
    });
  });

  // Clicking right-column previews: prev/next navigates smoothly, active opens case study
  document.querySelectorAll(".preview-card").forEach((card, idx) => {
    card.addEventListener("click", () => {
      if (idx === activeProjectIdx) {
        if (card.dataset.locked === "true") return;
        const href = projectsData[idx]?.href;
        if (href) window.location.href = href;
      } else {
        jumpToProject(idx);
      }
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });
  });

  // Keyboard ArrowDown / ArrowUp inside pinned projects (mirrors Figma prototype)
  window.addEventListener("keydown", (e) => {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (window.innerWidth < 960 || !isInPinnedProjects()) return;

    if (e.key === "ArrowDown" && activeProjectIdx < projectsData.length - 1) {
      e.preventDefault();
      jumpToProject(activeProjectIdx + 1);
    } else if (e.key === "ArrowUp" && activeProjectIdx > 0) {
      e.preventDefault();
      jumpToProject(activeProjectIdx - 1);
    }
  });
}

function renderExperience(key, flash = false) {
  const data = getExperienceItem(key);
  if (!data) return;
  activeExpKey = key;

  const company = document.getElementById("expDetailCompany");
  const meta = document.getElementById("expDetailMeta");
  const body = document.getElementById("expDetailBody");
  const panel = document.getElementById("expDetailPanel");

  if (company) company.textContent = data.company;
  if (meta) meta.textContent = data.meta;
  if (body) {
    body.innerHTML = "";
    data.paragraphs.forEach((txt) => {
      const p = document.createElement("p");
      p.textContent = txt;
      body.appendChild(p);
    });
  }

  document.querySelectorAll(".exp-slot").forEach((btn) => {
    const active = btn.dataset.exp === key;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
    if (active && flash) triggerFlash(btn);
  });

  if (flash && panel) triggerFlash(panel);
}

function initNavHighlight() {
  const sections = Array.from(document.querySelectorAll("main section[id], footer[id]"));
  const links = Array.from(document.querySelectorAll(".hud-nav a[data-nav]"));
  const telemetryTrack = document.getElementById("hudTelemetryTrack");
  const trackNodes = Array.from(document.querySelectorAll(".hud-telemetry__node[data-track-node]"));
  const trackOrder = ["proyectos", "persona", "experiencia", "herramientas", "bonus"];
  const pinnedOwnedIds = new Set(["proyectos", "persona", "personaCards", "experiencia"]);
  if (!sections.length || !links.length) return;

  const syncTrack = (id) => {
    const atFooter = id === "contacto";
    const mapped = atFooter ? "bonus" : (id === "personaCards" ? "persona" : id);
    const inProjects = mapped === "proyectos";
    if (telemetryTrack) {
      telemetryTrack.classList.toggle("is-in-projects", inProjects);
      telemetryTrack.classList.toggle("is-at-footer", atFooter);
    }
    document.querySelectorAll(".hud-telemetry__pip[data-proj-pip]").forEach((pip) => {
      const isCurrent = inProjects && pip.classList.contains("is-active");
      pip.setAttribute("aria-current", isCurrent ? "true" : "false");
    });

    const activeIdx = trackOrder.indexOf(mapped);
    if (activeIdx === -1) return;
    trackNodes.forEach((node) => {
      const nIdx = trackOrder.indexOf(node.dataset.trackNode);
      node.classList.toggle("is-active", nIdx === activeIdx);
      node.classList.toggle("is-passed", nIdx < activeIdx);
    });
    syncMobileMenuLocation(mapped);
  };

  const obs = new IntersectionObserver(
    (entries) => {
      const header = document.getElementById("siteHeader");
      const heroStillVisible = header && !header.classList.contains("is-hero-gone");
      const desktopPinned =
        window.innerWidth >= 960 &&
        !prefersReduced() &&
        Boolean(window.ScrollTrigger && window.ScrollTrigger.getById("storyPin"));

      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;

        // Never mark any nav link active while the user is still inside the Hero
        if (heroStillVisible) {
          links.forEach((l) => l.classList.remove("is-active"));
          return;
        }

        // On Desktop, ScrollTrigger owns exact pinned progress for proyectos/persona/experiencia
        if (desktopPinned && pinnedOwnedIds.has(id)) return;

        links.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === id));
        syncTrack(id);
      });
    },
    { rootMargin: "-35% 0px -45% 0px" }
  );

  sections.forEach((s) => obs.observe(s));

  // Dedicated footer observer so #hudTelemetryTrack reliably fades out over the orange F2 Footer at any viewport height
  const footerEl = document.getElementById("contacto");
  if (footerEl && telemetryTrack) {
    const footerObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          telemetryTrack.classList.toggle("is-at-footer", entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    footerObs.observe(footerEl);
  }
}

function syncMobileMenuLocation(sectionId) {
  const mapped = ["proyectos", "persona", "experiencia", "herramientas", "bonus"].includes(sectionId)
    ? sectionId
    : "proyectos";

  document.querySelectorAll(".mobile-hud-menu__link[data-mnav]").forEach((link) => {
    link.classList.toggle("is-current", link.dataset.mnav === mapped);
  });
  document.querySelectorAll(".mobile-hud-menu__node[data-mnode]").forEach((node) => {
    node.classList.toggle("is-current", node.dataset.mnode === mapped);
  });

  const locEl = document.getElementById("mobileMenuLoc");
  const activeIdxEl = document.querySelector(`.mobile-hud-menu__link[data-mnav="${mapped}"] .mobile-hud-menu__idx`);
  if (locEl && activeIdxEl) {
    locEl.textContent = `LOC: ${activeIdxEl.textContent.trim()}`;
  }
}

function runMobileMenuPixelSweep(opening) {
  if (prefersReduced()) return;
  const canvas = document.getElementById("mobileMenuPixels");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = window.innerWidth;
  const h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const isHC = document.documentElement.getAttribute("data-theme") === "high-contrast";
  const colors = isHC
    ? ["#F4F1EA", "#CFCBC2", "#FFFFFF"]
    : ["#FD5800", "#FF7A33", "#FFD8C2", "#FFFFFF"];

  const tile = 16;
  const cols = Math.ceil(w / tile);
  const rows = Math.ceil(h / tile);
  const duration = opening ? 340 : 210;
  const start = performance.now();

  const draw = (now) => {
    const p = Math.min(1, (now - start) / duration);
    ctx.clearRect(0, 0, w, h);
    if (p >= 1) return;

    const front = opening ? 1 - p : p; // Meets at center seam (0) on open, splits outward on close
    const band = 0.24;

    for (let r = 0; r < rows; r++) {
      const axis = Math.abs(r / rows - 0.5) * 2;
      const dist = Math.abs(axis - front);
      if (dist >= band) continue;

      for (let c = 0; c < cols; c++) {
        const hash = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
        const rand = hash - Math.floor(hash);
        if (rand <= 0.48) continue;

        const alpha = (1 - dist / band) * (1 - p * 0.45) * 0.82;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = colors[Math.floor(rand * colors.length) % colors.length];
        const size = rand > 0.78 ? tile * 0.5 : tile - 2;
        ctx.fillRect(c * tile + 1, r * tile + 1, size, size);

        if (rand > 0.92) {
          ctx.fillRect(c * tile - 10, r * tile + tile * 0.4, tile * 2.2, 2);
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  };

  requestAnimationFrame(draw);
}

function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  let isOpen = false;
  let hideTimer = 0;

  const getFocusables = () =>
    [btn, ...Array.from(drawer.querySelectorAll('a[href], button:not([disabled])'))];

  const syncSafariThemeColor = (menuOpen) => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    const isHC = document.documentElement.getAttribute("data-theme") === "high-contrast";
    if (isHC) {
      meta.setAttribute("content", "#0D0D0D");
    } else {
      meta.setAttribute("content", menuOpen ? "#30033D" : "#6B0686");
    }
  };

  const open = () => {
    if (isOpen) return;
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = 0;
    }
    isOpen = true;
    drawer.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-label", "Cerrar menú");
    document.documentElement.classList.add("is-mobile-menu-open");
    document.body.classList.add("is-mobile-menu-open");
    document.body.style.overflow = "hidden";
    syncSafariThemeColor(true);
    const lenis = getLenis();
    if (lenis) lenis.stop();

    // Sync active section indicator before opening
    const activeDesktopNav = document.querySelector(".hud-nav a.is-active")?.dataset.nav || "proyectos";
    syncMobileMenuLocation(activeDesktopNav);

    requestAnimationFrame(() => {
      drawer.classList.add("is-open");
      runMobileMenuPixelSweep(true);
      if (!prefersReduced()) {
        drawer.querySelectorAll(".mobile-hud-menu__name").forEach((el, i) => {
          setTimeout(() => scrambleText(el, 260), 130 + i * 38);
        });
      }
    });
  };

  const close = (returnFocus = false) => {
    if (!isOpen) return;
    isOpen = false;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Abrir menú");
    document.documentElement.classList.remove("is-mobile-menu-open");
    document.body.classList.remove("is-mobile-menu-open");
    document.body.style.overflow = "";
    syncSafariThemeColor(false);
    const lenis = getLenis();
    if (lenis) lenis.start();

    runMobileMenuPixelSweep(false);

    const delay = prefersReduced() ? 0 : 230;
    hideTimer = setTimeout(() => {
      if (!isOpen) drawer.hidden = true;
      hideTimer = 0;
    }, delay);

    if (returnFocus) btn.focus();
  };

  btn.addEventListener("click", () => {
    if (isOpen) close(false);
    else open();
  });

  drawer.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      e.stopPropagation();
      close(false);
      // Wait 1 frame so body overflow & Lenis are unlocked before scrolling to the target section
      requestAnimationFrame(() => {
        smoothScrollTo(href, 0.85);
      });
    }, true); // Capture phase so it runs before motion.js's bubble-phase listener while Lenis is still stopped
  });

  window.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close(true);
      return;
    }
    if (e.key === "Tab") {
      const focusables = getFocusables();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Close cleanly if viewport resizes to desktop
  window.addEventListener("resize", () => {
    if (isOpen && window.innerWidth >= 960) close(false);
  }, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguage();
  initAccessibilityDock();
  initPreloader();
  initSmoothScroll();
  initScrollProgress();
  initAsciiHero();
  initProjectsInteractions();
  initDraggableWindows("windowsCanvas");
  initDraggableWindows("bonusCanvas");
  initLookAt3D();
  initNavHighlight();
  initMobileMenu();
  renderExperience(activeExpKey, false);

  initGsapMotion((idx) => {
    if (idx !== activeProjectIdx) updateProjectUI(idx);
  });

  window.addEventListener("portfolio:langchange", () => {
    renderExperience(activeExpKey, false);
    syncAllFolderSVGs();
    const cur = document.querySelector(".mobile-hud-menu__link.is-current")?.dataset.mnav || "proyectos";
    syncMobileMenuLocation(cur);
  });

  document.querySelectorAll(".exp-slot").forEach((btn) => {
    btn.addEventListener("click", () => renderExperience(btn.dataset.exp, true));
  });

  const backTop = document.getElementById("backToTop");
  if (backTop) {
    backTop.addEventListener("click", () => smoothScrollTo(0, 0.9));
  }
});
