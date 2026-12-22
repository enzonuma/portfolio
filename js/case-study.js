/* ==========================================================================
   V5.0 CASE STUDY CONTROLLER — Tactical Game-UI Dossier Engine
   - Continuous Pixel-Exact SVG HUD Folders (Desktop sticky rail + Mobile headers)
   - Scroll-Spy Sync + Smooth Click-to-Chapter Jump (Lenis + 800ms Gentle morph)
   - PS1 Arcade Media Switcher Tabs (DESKTOP | MOBILE | UI KIT & Altafid Roles)
   - Upgraded HUD Lightbox (Prev/Next + Counter + Keyboard + Focus Restore)
   - Persistent ES/EN Bilingual Engine + Soft 95% B&W High-Contrast System Dock
   ========================================================================== */

import { initSmoothScroll, initScrollProgress, smoothScrollTo } from "./motion.js";
import { triggerFlash, prefersReduced } from "./windows.js";
import { initAccessibilityDock } from "./a11y.js";
import { initCaseLanguage, applyCaseLanguage } from "./case-i18n.js";

let morphRaf = 0;
let activeChapterIdx = 0;
let lockSpyUntil = 0;

/**
 * Exact continuous single-path SVG folder silhouette matching Home v4.6
 * (`projects-section-already-scrolled.png` & `new-card-mobile.png`).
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

  const leg = 24;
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

function syncAllCaseSVGs() {
  const folders = Array.from(document.querySelectorAll(".case-folder"));
  folders.forEach((folder, idx) => {
    const box = folder.querySelector(".hud-folder__box");
    const svg = folder.querySelector(".hud-folder__svg");
    const isActive = folder.classList.contains("is-active");
    const hasBottomNotch = isActive || idx < folders.length - 1;
    drawHudFolderGeometry(box, svg, hasBottomNotch);
  });

  document.querySelectorAll(".case-mobile-dossier").forEach((box) => {
    const svg = box.querySelector(".case-mobile-dossier__svg");
    drawHudFolderGeometry(box, svg, true);
  });
}

function animateCaseSVGsDuringTransition(durationMs = 860) {
  if (morphRaf) cancelAnimationFrame(morphRaf);
  const start = performance.now();
  const tick = (now) => {
    syncAllCaseSVGs();
    if (now - start < durationMs) {
      morphRaf = requestAnimationFrame(tick);
    } else {
      morphRaf = 0;
    }
  };
  morphRaf = requestAnimationFrame(tick);
}

function initCaseFolderObservers() {
  const boxes = [
    ...document.querySelectorAll(".case-folder .hud-folder__box"),
    ...document.querySelectorAll(".case-mobile-dossier")
  ];
  if (!boxes.length) return;

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => syncAllCaseSVGs());
    boxes.forEach((box) => ro.observe(box));
  }
  window.addEventListener("resize", syncAllCaseSVGs, { passive: true });
  window.addEventListener("portfolio:langchange", () => {
    requestAnimationFrame(syncAllCaseSVGs);
  });
  syncAllCaseSVGs();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncAllCaseSVGs);
  }
}

/* --------------------------------------------------------------------------
   STICKY LEFT HUD FOLDER RAIL + CONTINUOUS SCROLL-SPY & CLICK JUMP
   -------------------------------------------------------------------------- */
function initCaseFolders() {
  const folders = Array.from(document.querySelectorAll(".case-folder"));
  const chapters = Array.from(document.querySelectorAll(".case-chapter"));
  const mobileRoleBtns = Array.from(document.querySelectorAll(".altafid-mobile-role[data-role-jump]"));
  const railCounter = document.getElementById("railStageCounter");
  if (!folders.length || !chapters.length) return;

  const setActiveFolder = (idx) => {
    const clamped = Math.max(0, Math.min(folders.length - 1, idx));
    if (clamped === activeChapterIdx && folders[clamped].classList.contains("is-active")) return;
    activeChapterIdx = clamped;

    folders.forEach((folder, i) => {
      const active = i === clamped;
      folder.classList.toggle("is-active", active);
      const trigger = folder.querySelector(".hud-folder__trigger");
      if (trigger) trigger.setAttribute("aria-expanded", String(active));
    });

    mobileRoleBtns.forEach((btn, i) => {
      const active = i === clamped;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-current", active ? "true" : "false");
    });

    if (railCounter) {
      const curStr = String(clamped + 1).padStart(2, "0");
      const totStr = String(folders.length).padStart(2, "0");
      railCounter.textContent = `${curStr} / ${totStr}`;
    }

    animateCaseSVGsDuringTransition(prefersReduced() ? 40 : 880);
  };

  // Initialize first folder cleanly
  activeChapterIdx = -1;
  setActiveFolder(0);

  // Clicking any stacked folder activates it & smoothly scrolls to its chapter
  folders.forEach((folder, idx) => {
    const trigger = folder.querySelector(".hud-folder__trigger");
    if (!trigger) return;
    trigger.addEventListener("click", (e) => {
      if (e.detail > 0) trigger.blur(); // Clear lingering mouse focus while keeping keyboard focus intact
      lockSpyUntil = performance.now() + 950;
      setActiveFolder(idx);
      const chapter = chapters[idx];
      if (chapter) {
        const targetY = Math.max(0, chapter.getBoundingClientRect().top + window.scrollY - 108);
        smoothScrollTo(targetY, 0.8); // Figma Gentle 800ms
      }
    });
  });

  // Mobile sticky role switcher (Altafid): tap to jump cleanly to that role phase
  mobileRoleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.roleJump);
      if (!Number.isFinite(idx)) return;
      lockSpyUntil = performance.now() + 950;
      setActiveFolder(idx);
      const chapter = chapters[idx];
      if (chapter) {
        const offset = 152; // Header (84px) + sticky role switcher (~60px) + breathing room
        const targetY = Math.max(0, chapter.getBoundingClientRect().top + window.scrollY - offset);
        smoothScrollTo(targetY, 0.75);
      }
    });
  });

  // Scroll-spy syncing right canvas chapters -> sticky left stacked HUD folders & mobile role bar
  let spyTicking = false;
  const updateSpy = () => {
    spyTicking = false;
    const isMob = window.innerWidth < 960;
    if (isMob && !mobileRoleBtns.length) return;
    if (performance.now() < lockSpyUntil) return;

    const triggerY = isMob ? 190 : window.innerHeight * 0.34;
    let nextIdx = 0;

    // If scrolled right to the bottom of the dossier, lock cleanly onto the last chapter
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 90;
    if (nearBottom) {
      nextIdx = chapters.length - 1;
    } else {
      for (let i = 0; i < chapters.length; i++) {
        const rect = chapters[i].getBoundingClientRect();
        if (rect.top <= triggerY) {
          nextIdx = i;
        }
      }
    }

    setActiveFolder(nextIdx);
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!spyTicking) {
        spyTicking = true;
        requestAnimationFrame(updateSpy);
      }
    },
    { passive: true }
  );

  // Expose helper for Altafid left-folder module quick-jump pills
  return {
    jumpToChapter: (idx) => {
      lockSpyUntil = performance.now() + 950;
      setActiveFolder(idx);
      const chapter = chapters[idx];
      if (chapter) {
        const targetY = Math.max(0, chapter.getBoundingClientRect().top + window.scrollY - 108);
        smoothScrollTo(targetY, 0.8);
      }
    }
  };
}

/* --------------------------------------------------------------------------
   PS1 ARCADE MEDIA DECKS (DESKTOP | MOBILE | UI KIT + Altafid Role Sub-Modules)
   -------------------------------------------------------------------------- */
function initMediaDecks(folderController) {
  const decks = Array.from(document.querySelectorAll("[data-media-deck]"));
  if (!decks.length) return;

  const activateDeckTab = (deck, tabKey, flash = true) => {
    const tabs = Array.from(deck.querySelectorAll(".case-media-tab[data-tab]"));
    const panels = Array.from(deck.querySelectorAll(".case-media-panel[data-panel]"));
    const counter = deck.querySelector("[data-deck-counter]");
    const deckId = deck.dataset.mediaDeck;

    let activeIdx = 0;
    tabs.forEach((tab, idx) => {
      const active = tab.dataset.tab === tabKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      if (active) {
        activeIdx = idx;
        if (flash) triggerFlash(tab);
        if (window.innerWidth < 960 && typeof tab.scrollIntoView === "function") {
          tab.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", inline: "center", block: "nearest" });
        }
      }
    });

    if (counter && tabs.length) {
      counter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(tabs.length).padStart(2, "0")}`;
    }

    panels.forEach((panel) => {
      const show = panel.dataset.panel === tabKey;
      panel.hidden = !show;
    });

    // Sync matching Altafid quick-jump pills inside the left sticky folder (if present)
    if (deckId) {
      document.querySelectorAll(`.case-folder__module-pill[data-deck="${deckId}"]`).forEach((pill) => {
        const active = pill.dataset.tab === tabKey;
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-pressed", String(active));
      });
    }

    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  };

  decks.forEach((deck) => {
    const tabs = Array.from(deck.querySelectorAll(".case-media-tab[data-tab]"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activateDeckTab(deck, tab.dataset.tab, true);
      });
    });
  });

  // Wire left-rail module quick-jump pills (Altafid)
  document.querySelectorAll(".case-folder__module-pill[data-deck]").forEach((pill) => {
    pill.addEventListener("click", (e) => {
      e.stopPropagation();
      const deckId = pill.dataset.deck;
      const tabKey = pill.dataset.tab;
      const chapterIdx = Number(pill.dataset.chapter);
      const deck = document.querySelector(`[data-media-deck="${deckId}"]`);
      if (deck && tabKey) {
        activateDeckTab(deck, tabKey, true);
      }
      if (folderController && Number.isFinite(chapterIdx)) {
        folderController.jumpToChapter(chapterIdx);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   UPGRADED HUD LIGHTBOX (Prev/Next within visible chapter/deck + Counter + Keys)
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;

  const img = lightbox.querySelector("#lightboxImg");
  const cap = lightbox.querySelector("#lightboxCap");
  const counter = lightbox.querySelector("#lightboxCounter");
  const closeBtn = lightbox.querySelector("#lightboxClose");
  const prevBtn = lightbox.querySelector("#lightboxPrev");
  const nextBtn = lightbox.querySelector("#lightboxNext");

  let gallery = [];
  let currentIdx = 0;
  let lastTrigger = null;

  const renderCurrent = () => {
    const item = gallery[currentIdx];
    if (!item) return;
    img.src = item.src;
    img.alt = item.alt;
    cap.textContent = item.caption;
    if (counter) {
      const cur = String(currentIdx + 1).padStart(2, "0");
      const tot = String(gallery.length).padStart(2, "0");
      counter.textContent = `FIG ${cur} / ${tot}`;
    }
    if (prevBtn) prevBtn.disabled = gallery.length <= 1;
    if (nextBtn) nextBtn.disabled = gallery.length <= 1;
  };

  const openFromFrame = (frame) => {
    // Collect visible frames within the same chapter (or hero alone)
    const scope = frame.closest(".case-media-panel, .case-chapter, .case-hero") || document;
    const nodes = Array.from(scope.querySelectorAll(".screen-frame, .case-hero-media")).filter((el) => {
      const hiddenParent = el.closest("[hidden]");
      return !hiddenParent;
    });

    gallery = nodes
      .map((node) => {
        const pic = node.querySelector("img");
        if (!pic) return null;
        const fig = node.closest("figure");
        const capEl = fig ? fig.querySelector(".screen-caption__text, .screen-caption") : null;
        return {
          node,
          src: pic.src,
          alt: pic.alt || "",
          caption: (capEl ? capEl.textContent.trim() : "") || pic.alt || ""
        };
      })
      .filter(Boolean);

    currentIdx = Math.max(0, gallery.findIndex((g) => g.node === frame));
    lastTrigger = frame;
    renderCurrent();
    lightbox.hidden = false;
    if (closeBtn) closeBtn.focus();
  };

  const step = (dir) => {
    if (gallery.length <= 1) return;
    currentIdx = (currentIdx + dir + gallery.length) % gallery.length;
    renderCurrent();
  };

  const close = () => {
    lightbox.hidden = true;
    img.src = "";
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll(".screen-frame, .case-hero-media").forEach((frame) => {
    const pic = frame.querySelector("img");
    if (!pic) return;
    frame.setAttribute("tabindex", "0");
    frame.setAttribute("role", "button");
    const fig = frame.closest("figure");
    const capText = fig?.querySelector(".screen-caption__text")?.textContent || pic.alt || "Imagen";
    frame.setAttribute("aria-label", `Ampliar: ${capText}`);

    frame.addEventListener("click", () => openFromFrame(frame));
    frame.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFromFrame(frame);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => step(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) close();
  });

  window.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });
}

/* --------------------------------------------------------------------------
   BOOT
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initCaseLanguage();
  initAccessibilityDock({ onLanguageChange: applyCaseLanguage });
  initSmoothScroll();
  initScrollProgress();
  initCaseFolderObservers();

  const folderController = initCaseFolders();
  initMediaDecks(folderController);
  initLightbox();

  const backTop = document.getElementById("backToTop");
  if (backTop) {
    backTop.addEventListener("click", () => {
      smoothScrollTo(0, 0.85);
    });
  }
});
