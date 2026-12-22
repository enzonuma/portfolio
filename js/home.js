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
import {
  initPreloader,
  initSmoothScroll,
  initScrollProgress,
  initGsapMotion,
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
  document.querySelectorAll(".hud-telemetry__pip[data-proj-pip]").forEach((pip) => {
    const pIdx = Number(pip.dataset.projPip);
    pip.classList.toggle("is-active", pIdx === idx);
    pip.setAttribute("aria-current", pIdx === idx ? "true" : "false");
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
  const trackNodes = Array.from(document.querySelectorAll(".hud-telemetry__node[data-track-node]"));
  const trackOrder = ["proyectos", "persona", "experiencia", "herramientas", "bonus"];
  if (!sections.length || !links.length) return;

  const syncTrack = (id) => {
    const mapped = id === "contacto" ? "bonus" : (id === "personaCards" ? "persona" : id);
    const activeIdx = trackOrder.indexOf(mapped);
    if (activeIdx === -1) return;
    trackNodes.forEach((node) => {
      const nIdx = trackOrder.indexOf(node.dataset.trackNode);
      node.classList.toggle("is-active", nIdx === activeIdx);
      node.classList.toggle("is-passed", nIdx < activeIdx);
    });
  };

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === id));
          syncTrack(id);
        }
      });
    },
    { rootMargin: "-35% 0px -45% 0px" }
  );

  sections.forEach((s) => obs.observe(s));
}

function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  const close = () => {
    drawer.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };

  btn.addEventListener("click", () => {
    const nextOpen = drawer.hidden;
    drawer.hidden = !nextOpen;
    btn.setAttribute("aria-expanded", String(nextOpen));
  });

  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) close();
  });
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
  });

  document.querySelectorAll(".exp-slot").forEach((btn) => {
    btn.addEventListener("click", () => renderExperience(btn.dataset.exp, true));
  });

  const backTop = document.getElementById("backToTop");
  if (backTop) {
    backTop.addEventListener("click", () => smoothScrollTo(0, 0.9));
  }
});
