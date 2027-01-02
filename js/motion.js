/* ==========================================================================
   V3 MOTION SYSTEM (v4.4 — Unified Story & Cards->Exp Pinned Pixel Stages)
   - Desktop Stage 1 (#storyStage):
       Hero Zoom -> Projects Ease-In -> 4 Beats -> TRUE SVG Pixel-Mask ->
       Persona Manifesto 20%->100% Fill + CTA
   - Desktop Stage 2 (#cardsExpStage):
       Persona Cards + Play Note Hold -> Cards Pixel Dissolve + Note Fade ->
       Immediate Centered Experiencia Pixel Assemble -> Hold -> Normal Scroll
   - Herramientas Cascade: Desktop staggered all-at-once | Mobile per-row on enter
   - Bonus Draggable Stat Cards: Pixel-assemble entrance (Desktop stagger | Mobile per-card)
   Timings from Figma Prototype: Quick 375ms | Gentle 800ms | Smooth Scroll
   ========================================================================== */

import {
  PIXEL_CONFIG,
  createViewportPixelMask,
  createElementPixelMask,
  scrambleText
} from "./pixel-transition.js";
import { projectsData } from "./data.js";

const PROJECT_COUNT = Math.max(1, projectsData.length);

/**
 * ============================================================================
 * CONFIGURACIÓN DE DISTANCIAS DE SCROLL (en píxeles de desplazamiento)
 * Referencia práctica: 1 scroll largo de rueda/trackpad ≈ 350px – 420px
 *   - 1 scroll largo  ≈ 380px
 *   - 2 scrolls largos ≈ 750px
 *   - 4 scrolls largos ≈ 1450px
 * ============================================================================
 */
export const SCROLL_CONFIG = {
  heroZoomPx: 1400,              // Zoom del retrato ASCII del Hero (~3.5 scrolls)
  projectsEaseInPx: 420,         // Entrada ease-in de Proyectos desde el fondo (~1 scroll)
  projectsPerItemPx: 620,        // Scroll por cada proyecto destacado (x5 = 3100px)
  projectsToPersonaMaskPx: 1450, // Máscara de píxeles Proyectos -> Persona (~3.5–4 scrolls largos)
  personaManifestoFillPx: 1650,  // Llenado 44% -> 100% del manifiesto Persona (~4 scrolls)
  personaHoldCtaPx: 140,         // Pausa breve al 100% con "me representa ser" visible (menos aire muerto)
  cardsHoldPx: 500,              // Pausa de lectura/juego en Cards antes de pixelar (~1.3 scrolls)
  cardsDissolvePx: 720,          // Disolución en píxeles de las 3 cards + fade del aviso (~2 scrolls)
  expAssemblePx: 720,            // Armado inmediato en píxeles de Experiencia centrada (~2 scrolls)
  expHoldPx: 360                 // Pausa breve con Experiencia completa antes de seguir a Stack
};

const STORY_MARKS = (() => {
  const sHeroEnd = SCROLL_CONFIG.heroZoomPx;
  const sProjInEnd = sHeroEnd + SCROLL_CONFIG.projectsEaseInPx;
  const sProjBeatsEnd = sProjInEnd + SCROLL_CONFIG.projectsPerItemPx * PROJECT_COUNT;
  const sMaskEnd = sProjBeatsEnd + SCROLL_CONFIG.projectsToPersonaMaskPx;
  // Start illuminating Manifesto during the final 35% of the pixel-mask (organic scroll cue, zero extra HUD)
  const sManifestoStart = sMaskEnd - Math.round(SCROLL_CONFIG.projectsToPersonaMaskPx * 0.35);
  const sFillEnd = sMaskEnd + SCROLL_CONFIG.personaManifestoFillPx;
  const total = sFillEnd + SCROLL_CONFIG.personaHoldCtaPx;
  return {
    total,
    heroEnd: sHeroEnd / total,
    projInEnd: sProjInEnd / total,
    projBeatLen: SCROLL_CONFIG.projectsPerItemPx / total,
    projBeatsEnd: sProjBeatsEnd / total,
    manifestoStart: sManifestoStart / total,
    maskEnd: sMaskEnd / total,
    fillEnd: sFillEnd / total
  };
})();

const CARDS_EXP_MARKS = (() => {
  const cHoldEnd = SCROLL_CONFIG.cardsHoldPx;
  const cDissolveEnd = cHoldEnd + SCROLL_CONFIG.cardsDissolvePx;
  // Last card (idx 2, right side) starts dissolving at dP=0.24 with span 0.76:
  // reaches 70% dissolved at dP = 0.24 + 0.70 * 0.76 = 0.772 -> start left Experiencia right here!
  const eAssembleStart = cHoldEnd + Math.round(SCROLL_CONFIG.cardsDissolvePx * 0.772);
  const eAssembleEnd = eAssembleStart + SCROLL_CONFIG.expAssemblePx;
  const total = eAssembleEnd + SCROLL_CONFIG.expHoldPx;
  return {
    total,
    holdEnd: cHoldEnd / total,
    dissolveEnd: cDissolveEnd / total,
    assembleStart: eAssembleStart / total,
    assembleEnd: eAssembleEnd / total
  };
})();

let lenisInstance = null;

export function getLenis() {
  return lenisInstance;
}

export function smoothScrollTo(target, durationSec = 0.8) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenisInstance && !reduce) {
    lenisInstance.scrollTo(target, { duration: durationSec });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  } else if (typeof target === "string") {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  } else if (target && typeof target.scrollIntoView === "function") {
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
}

export function scrollToProjectIndex(idx) {
  const st = window.ScrollTrigger ? window.ScrollTrigger.getById("storyPin") : null;
  if (!st) return false;
  const clamped = Math.max(0, Math.min(PROJECT_COUNT - 1, idx));
  const targetP = STORY_MARKS.projInEnd + (clamped + 0.45) * STORY_MARKS.projBeatLen;
  const targetY = st.start + (st.end - st.start) * targetP;
  smoothScrollTo(targetY, 0.8); // Figma Gentle 800ms
  return true;
}

export function isInPinnedProjects() {
  const st = window.ScrollTrigger ? window.ScrollTrigger.getById("storyPin") : null;
  if (!st) return false;
  return st.isActive && st.progress >= STORY_MARKS.heroEnd && st.progress <= STORY_MARKS.projBeatsEnd;
}

function splitManifestoChars(el) {
  if (!el || el.dataset.splitDone === "1") {
    return el ? Array.from(el.querySelectorAll(".manifesto-char")) : [];
  }

  const chars = [];
  const frag = document.createDocumentFragment();

  const processText = (text, isAccent) => {
    const tokens = text.split(/(\s+)/);
    tokens.forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) {
        frag.appendChild(document.createTextNode(" "));
        return;
      }
      const wordSpan = document.createElement("span");
      wordSpan.className = isAccent ? "manifesto-word manifesto-accent" : "manifesto-word";
      wordSpan.setAttribute("aria-hidden", "true");
      for (const ch of Array.from(tok)) {
        const cSpan = document.createElement("span");
        cSpan.className = "manifesto-char";
        cSpan.textContent = ch;
        wordSpan.appendChild(cSpan);
        chars.push(cSpan);
      }
      frag.appendChild(wordSpan);
    });
  };

  Array.from(el.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      processText(node.textContent || "", false);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const accent = node.classList.contains("manifesto-accent");
      processText(node.textContent || "", accent);
    }
  });

  el.textContent = "";
  el.appendChild(frag);
  el.dataset.splitDone = "1";
  return chars;
}

export function initSmoothScroll() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      if (href === "#top") {
        e.preventDefault();
        smoothScrollTo(0, 0.85);
        return;
      }

      if (window.innerWidth >= 960 && !reduce && window.ScrollTrigger) {
        const storySt = window.ScrollTrigger.getById("storyPin");
        const cardsExpSt = window.ScrollTrigger.getById("cardsExpPin");

        if (storySt && href === "#proyectos") {
          e.preventDefault();
          scrollToProjectIndex(0);
          return;
        }
        if (storySt && href === "#persona") {
          e.preventDefault();
          const targetY = storySt.start + (storySt.end - storySt.start) * (STORY_MARKS.maskEnd + 0.006);
          smoothScrollTo(targetY, 0.85);
          return;
        }
        if (cardsExpSt && href === "#personaCards") {
          e.preventDefault();
          smoothScrollTo(cardsExpSt.start + 12, 0.85);
          return;
        }
        if (cardsExpSt && href === "#experiencia") {
          e.preventDefault();
          const targetY = cardsExpSt.start + (cardsExpSt.end - cardsExpSt.start) * (CARDS_EXP_MARKS.assembleEnd + 0.02);
          smoothScrollTo(targetY, 0.85);
          return;
        }
      }

      const dest = document.querySelector(href);
      if (!dest) return;
      e.preventDefault();
      smoothScrollTo(dest, 0.85);
    });
  });

  if (reduce || !window.Lenis || !window.gsap) return;

  const gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  lenisInstance = new window.Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.95
  });

  if (window.ScrollTrigger) {
    lenisInstance.on("scroll", window.ScrollTrigger.update);
  }

  gsap.ticker.add((time) => {
    lenisInstance.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

export function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  const skipBtn = document.getElementById("preloaderSkip");
  const fxCanvas = document.getElementById("preloaderFxCanvas");
  const logoStage = document.getElementById("preloaderLogoStage");
  const logoSvg = document.getElementById("preloaderLogoSvg");
  const crtBeam = document.getElementById("preloaderCrtBeam");
  const barWrap = document.getElementById("preloaderBar");
  const barFill = document.getElementById("preloaderBarFill");
  const barLabel = document.getElementById("preloaderBarLabel");
  const biosRows = Array.from(preloader.querySelectorAll("[data-bios-row]"));
  const heroStage = document.getElementById("heroStage");

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = sessionStorage.getItem("v5_preloader_seen") === "1";

  const setThemeColor = (booting) => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    const isHC = document.documentElement.getAttribute("data-theme") === "high-contrast";
    if (isHC) meta.setAttribute("content", "#0D0D0D");
    else meta.setAttribute("content", booting ? "#30033D" : "#6B0686");
  };

  let dismissed = false;
  let rafId = 0;

  const cleanup = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    preloader.classList.add("is-done");
    preloader.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lenisInstance) lenisInstance.start();
    setThemeColor(false);
    if (heroStage) {
      heroStage.classList.remove("is-boot-pre");
      setTimeout(() => heroStage.classList.remove("is-boot-reveal"), 560);
    }
  };

  if (seen) {
    dismissed = true;
    preloader.classList.add("is-done");
    preloader.setAttribute("aria-hidden", "true");
    return;
  }

  document.body.style.overflow = "hidden";
  if (lenisInstance) lenisInstance.stop();
  setThemeColor(true);
  if (heroStage && !reduce) heroStage.classList.add("is-boot-pre");

  const getPalette = () => {
    const isHC = document.documentElement.getAttribute("data-theme") === "high-contrast";
    return isHC
      ? { main: "#F4F1EA", glow: "#FFFFFF", warm: "#D6D1C6" }
      : { main: "#FD5800", glow: "#FFFFFF", warm: "#FFD8C2" };
  };

  const sizeFx = () => {
    if (!fxCanvas) return { ctx: null, w: window.innerWidth, h: window.innerHeight };
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (fxCanvas.width !== Math.round(w * dpr) || fxCanvas.height !== Math.round(h * dpr)) {
      fxCanvas.width = Math.round(w * dpr);
      fxCanvas.height = Math.round(h * dpr);
    }
    const ctx = fxCanvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  };

  const finish = (instant = false) => {
    if (dismissed) return;
    dismissed = true;
    sessionStorage.setItem("v5_preloader_seen", "1");
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }

    if (reduce || instant) {
      preloader.style.transition = instant ? "none" : "opacity 180ms ease";
      preloader.style.opacity = "0";
      setTimeout(cleanup, instant ? 0 : 190);
      return;
    }

    // Blast-Door Split + Central Seam ASCII/Pixel Spark Burst + Hero Micro-Zoom Settle
    setThemeColor(false);
    preloader.classList.add("is-splitting");
    if (heroStage) {
      heroStage.classList.remove("is-boot-pre");
      heroStage.classList.add("is-boot-reveal");
    }
    document.body.style.overflow = "";
    if (lenisInstance) lenisInstance.start();

    const { ctx, w, h } = sizeFx();
    const colsObj = getPalette();
    const exitStart = performance.now();
    const exitDur = 420;
    const tile = 18;
    const cols = Math.ceil(w / tile);
    const rows = Math.ceil(h / tile);
    const glyphs = "#@%/*+01";

    const tickSeam = (now) => {
      const p = Math.min(1, (now - exitStart) / exitDur);
      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        ctx.font = "700 12px Inconsolata, monospace";
        for (let r = 0; r < rows; r++) {
          const axis = Math.abs(r / rows - 0.5) * 2;
          const dist = Math.abs(axis - p);
          if (dist >= 0.16) continue;
          for (let c = 0; c < cols; c++) {
            const hash = Math.sin(c * 14.21 + r * 67.3) * 43758.5453;
            const rand = hash - Math.floor(hash);
            if (rand < 0.54) continue;
            ctx.globalAlpha = (1 - dist / 0.16) * (1 - p * 0.4) * 0.85;
            ctx.fillStyle = rand > 0.86 ? colsObj.glow : colsObj.main;
            if (rand > 0.72) {
              const g = glyphs[Math.floor((p * 18 + c + r) % glyphs.length)];
              ctx.fillText(g, c * tile, r * tile + 12);
            } else {
              ctx.fillRect(c * tile, r * tile, tile - 2, tile - 2);
            }
          }
        }
        ctx.globalAlpha = 1;
      }
      if (p < 1) {
        rafId = requestAnimationFrame(tickSeam);
      } else {
        if (ctx) ctx.clearRect(0, 0, w, h);
        cleanup();
      }
    };
    rafId = requestAnimationFrame(tickSeam);
  };

  if (skipBtn) {
    skipBtn.addEventListener("click", () => finish(false));
    requestAnimationFrame(() => skipBtn.focus({ preventScroll: true }));
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !dismissed) finish(false);
  }, { once: true });

  const updateBios = (progress) => {
    const ranges = [
      { start: 0.18, end: 0.46 },
      { start: 0.44, end: 0.70 },
      { start: 0.66, end: 0.92 }
    ];
    biosRows.forEach((row, i) => {
      const dotsEl = row.querySelector(".preloader-bios__dots");
      const statusEl = row.querySelector(".preloader-bios__status");
      const { start, end } = ranges[i];
      if (progress < start) {
        row.classList.remove("is-active", "is-ok");
        if (dotsEl && row._lastDots !== 0) {
          dotsEl.textContent = "";
          row._lastDots = 0;
        }
        if (statusEl && statusEl.textContent !== "") statusEl.textContent = "";
      } else if (progress < end) {
        row.classList.add("is-active");
        row.classList.remove("is-ok");
        const lp = (progress - start) / (end - start);
        const count = Math.max(1, Math.floor(lp * 28));
        if (dotsEl && row._lastDots !== count) {
          dotsEl.textContent = ".".repeat(count);
          row._lastDots = count;
        }
        if (statusEl && statusEl.textContent !== "") statusEl.textContent = "";
      } else {
        row.classList.add("is-ok");
        row.classList.remove("is-active");
        if (dotsEl && row._lastDots !== 36) {
          dotsEl.textContent = "....................................";
          row._lastDots = 36;
        }
        if (statusEl && statusEl.textContent !== "OK") statusEl.textContent = "OK";
      }
    });
  };

  const updateBar = (progress) => {
    const pct = Math.min(100, Math.round(progress * 100));
    if (barFill) barFill.style.transform = `scaleX(${progress})`;
    if (barLabel) {
      barLabel.textContent = pct >= 100 ? "SYS // READY 100%" : `LOADING ${String(pct).padStart(2, "0")}%`;
      const trackW = barWrap ? barWrap.clientWidth : window.innerWidth;
      const lblW = barLabel.offsetWidth || 110;
      const tx = Math.max(0, Math.min(trackW - lblW, progress * trackW - lblW * 0.5));
      barLabel.style.transform = `translate3d(${tx}px, 0, 0)`;
    }
  };

  if (reduce) {
    if (logoSvg) logoSvg.classList.add("is-lit");
    updateBios(1);
    updateBar(1);
    setTimeout(() => finish(false), 380);
    return;
  }

  // Sample exact isotipo bitmap from inline SVG data URI (zero network lag!) for ASCII-glitch logo assembly
  let logoCells = [];
  const sampleLogo = () => {
    if (!logoSvg) return;
    const svgStr = new XMLSerializer().serializeToString(logoSvg);
    const img = new Image();
    img.onload = () => {
      const cols = 16;
      const rows = 18;
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;
      const list = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (data[(r * cols + c) * 4 + 3] > 40) {
            const hash = Math.sin(c * 19.13 + r * 47.71) * 43758.5453;
            const rand = hash - Math.floor(hash);
            list.push({
              u: c / cols,
              v: r / rows,
              uw: 1 / cols,
              vh: 1 / rows,
              order: rand,
              rowHash: Math.sin(r * 31.7) * 43758.5453,
              glyph: "#@%/*+01"[Math.floor(rand * 8)]
            });
          }
        }
      }
      logoCells = list;
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
  };
  sampleLogo();

  // Pre-generate subtle ambient ASCII background nodes (visually bridges to the Hero ASCII portrait!)
  const ambientNodes = Array.from({ length: 72 }, (_, i) => {
    const h1 = Math.sin(i * 12.9898) * 43758.5453;
    const h2 = Math.sin(i * 78.233) * 43758.5453;
    return {
      u: h1 - Math.floor(h1),
      v: h2 - Math.floor(h2),
      phase: (i * 0.37) % 1,
      glyph: ".:-=+*#%@/"[i % 10]
    };
  });

  const totalDuration = 2500; // UX sweet spot: 2.5s
  const startTime = performance.now();
  const glyphs = "#@%/*+01XY";

  const tick = (now) => {
    if (dismissed) return;
    const raw = Math.min(1, (now - startTime) / totalDuration);
    const progress = raw < 1 ? Math.min(0.995, raw * 0.92 + Math.pow(raw, 2) * 0.08) : 1;

    updateBar(progress);
    updateBios(progress);

    const { ctx, w, h } = sizeFx();
    const colsObj = getPalette();

    // 1. CRT horizontal ignition beam (0% -> 12%)
    if (crtBeam) {
      if (progress < 0.12) {
        const bp = progress / 0.12;
        crtBeam.style.opacity = String(Math.sin(bp * Math.PI));
        crtBeam.style.transform = `scaleX(${bp})`;
      } else {
        crtBeam.style.opacity = "0";
      }
    }

    if (ctx) {
      ctx.clearRect(0, 0, w, h);

      // 2. Ambient ASCII glitch shimmer across the blast-door background (bridges into Hero ASCII!)
      ctx.font = "700 12px Inconsolata, monospace";
      const glitchPulse = Math.sin(progress * 42) > 0.86;
      for (let i = 0; i < ambientNodes.length; i++) {
        const n = ambientNodes[i];
        const flicker = Math.sin(progress * 18 + n.phase * 12);
        if (flicker < 0.15) continue;
        const x = n.u * w + (glitchPulse && i % 5 === 0 ? 8 : 0);
        const y = n.v * h;
        ctx.globalAlpha = 0.07 + flicker * 0.11;
        ctx.fillStyle = flicker > 0.88 ? colsObj.warm : colsObj.main;
        const g = flicker > 0.7 ? glyphs[Math.floor((progress * 24 + i) % glyphs.length)] : n.glyph;
        ctx.fillText(g, x, y);
      }

      // 3. Giant Isotipo formed by glitching ASCII matrix + phosphor light flashes (6% -> 60%)
      if (logoStage && logoCells.length && progress >= 0.05 && progress < 0.64) {
        const logoRect = logoStage.getBoundingClientRect();
        const appear = Math.min(1, (progress - 0.05) / 0.42);
        const fadeOut = progress > 0.46 ? Math.max(0, 1 - (progress - 0.46) / 0.18) : 1;

        for (let i = 0; i < logoCells.length; i++) {
          const cell = logoCells[i];
          if (cell.order > appear) continue;
          const freshness = Math.max(0, 1 - (appear - cell.order) * 2.8);
          const sliceJitter =
            (freshness > 0.4 || (progress > 0.36 && progress < 0.46)) && (i % 4 === 0)
              ? Math.sin(progress * 110 + cell.rowHash) * 7
              : 0;
          const x = logoRect.left + cell.u * logoRect.width + sliceJitter;
          const y = logoRect.top + cell.v * logoRect.height;
          const ch = Math.max(7, cell.vh * logoRect.height);

          ctx.font = `700 ${Math.round(ch * 1.18)}px Inconsolata, monospace`;
          ctx.globalAlpha = fadeOut * (0.76 + freshness * 0.24);
          ctx.fillStyle = freshness > 0.58 ? colsObj.glow : (freshness > 0.24 ? colsObj.warm : colsObj.main);
          const g = freshness > 0.18 ? glyphs[Math.floor((progress * 32 + i * 3) % glyphs.length)] : cell.glyph;
          ctx.fillText(g, x, y + ch);

          // Phosphor light bloom highlight on fresh ASCII ignitions
          if (freshness > 0.66) {
            ctx.globalAlpha = fadeOut * 0.32;
            ctx.fillStyle = colsObj.main;
            ctx.fillRect(x - 2, y - 1, ch + 4, ch + 2);
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    // 4. Crystallize ASCII isotipo into razor-sharp glowing vector SVG with brief CRT glitch snap
    if (logoSvg) {
      if (progress < 0.44) {
        logoSvg.style.opacity = "0";
        logoSvg.classList.remove("is-crt-glitch", "is-lit");
      } else if (progress < 0.52) {
        logoSvg.style.opacity = "";
        logoSvg.classList.add("is-crt-glitch");
        logoSvg.classList.remove("is-lit");
      } else {
        logoSvg.style.opacity = "";
        logoSvg.classList.remove("is-crt-glitch");
        logoSvg.classList.add("is-lit");
      }
    }

    if (raw < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      setTimeout(() => finish(false), 150);
    }
  };

  rafId = requestAnimationFrame(tick);
}

export function initScrollProgress() {
  const rail = document.getElementById("scrollRail");
  const header = document.getElementById("siteHeader");
  const heroStage = document.getElementById("heroStage");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    if (rail) rail.style.transform = `scaleX(${ratio})`;

    if (header && heroStage && (reduce || !window.ScrollTrigger)) {
      const heroGone = reduce
        ? heroStage.getBoundingClientRect().bottom <= 80
        : window.scrollY > window.innerHeight * 1.1;
      header.classList.toggle("is-hero-gone", heroGone);
      if (!reduce) {
        heroStage.classList.toggle("is-hidden", heroGone);
      }
    }
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

export function initGsapMotion(onProjectScrollIndex) {
  if (!window.gsap) return;
  const gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  const header = document.getElementById("siteHeader");
  const heroSpacer = document.getElementById("heroSpacer");
  const heroStage = document.getElementById("heroStage");
  const asciiWrap = document.getElementById("heroAsciiWrap");
  const heroEnzo = document.getElementById("heroEnzo");
  const heroBio = document.getElementById("heroBio");
  const heroRoles = document.getElementById("heroRoles");
  const heroNunez = document.getElementById("heroNunez");
  const heroScrollAssist = document.getElementById("heroScrollAssist");
  const storyStage = document.getElementById("storyStage");
  const projectsSection = document.getElementById("proyectos");
  const projectsStage = document.getElementById("projectsStage");
  const personaManifesto = document.getElementById("personaManifesto");
  const personaManifestoCta = document.getElementById("personaManifestoCta");
  const cardsExpStage = document.getElementById("cardsExpStage");
  const personaCards = document.getElementById("personaCards");
  const personaPlayFooter = document.getElementById("personaPlayFooter");
  const expSection = document.getElementById("experiencia");
  const herramientasSection = document.getElementById("herramientas");
  const bonusSection = document.getElementById("bonus");
  const navLinks = Array.from(document.querySelectorAll(".hud-nav a[data-nav]"));
  const telemetryTrack = document.getElementById("hudTelemetryTrack");
  const trackNodes = Array.from(document.querySelectorAll(".hud-telemetry__node[data-track-node]"));
  const trackOrder = ["proyectos", "persona", "experiencia", "herramientas", "bonus"];

  const setActiveNav = (id) => {
    navLinks.forEach((l) => l.classList.toggle("is-active", Boolean(id) && l.dataset.nav === id));
    const inProjects = id === "proyectos";
    if (telemetryTrack) {
      telemetryTrack.classList.toggle("is-in-projects", inProjects);
      const footerEl = document.getElementById("contacto");
      const footerVisible = footerEl ? footerEl.getBoundingClientRect().top < window.innerHeight * 0.85 : false;
      if (!footerVisible) telemetryTrack.classList.remove("is-at-footer");
    }
    document.querySelectorAll(".hud-telemetry__pip[data-proj-pip]").forEach((pip) => {
      const isCurrent = inProjects && pip.classList.contains("is-active");
      pip.setAttribute("aria-current", isCurrent ? "true" : "false");
    });
    const activeIdx = id ? trackOrder.indexOf(id) : -1;
    if (activeIdx !== -1 && trackNodes.length) {
      trackNodes.forEach((node) => {
        const nIdx = trackOrder.indexOf(node.dataset.trackNode);
        node.classList.toggle("is-active", nIdx === activeIdx);
        node.classList.toggle("is-passed", nIdx < activeIdx);
      });
    }
  };

  // Trigger cyber-scramble write-in on header "enzo / núñez" whenever Hero finishes exiting
  const wordmarkLines = header ? Array.from(header.querySelectorAll(".brand-wordmark span")) : [];
  let wasHeroGone = false;
  const setHeroGoneState = (gone) => {
    if (heroStage) heroStage.classList.toggle("is-hidden", gone);
    if (header) header.classList.toggle("is-hero-gone", gone);
    if (telemetryTrack) telemetryTrack.classList.toggle("is-visible", gone);
    if (gone && !wasHeroGone && wordmarkLines.length) {
      scrambleText(wordmarkLines[0], 420);
      if (wordmarkLines[1]) {
        setTimeout(() => scrambleText(wordmarkLines[1], 480), 90);
      }
    }
    wasHeroGone = gone;
  };

  const mm = gsap.matchMedia();

  // ------------------------------------------------------------------------
  // 1A. DESKTOP UNIFIED STORY STAGE + CENTERED CARDS -> EXPERIENCIA PIXEL HANDOFF
  // ------------------------------------------------------------------------
  mm.add("(prefers-reduced-motion: no-preference) and (min-width: 960px)", () => {
    if (!heroStage || !asciiWrap || !storyStage || !projectsSection || !projectsStage || !window.ScrollTrigger) return;

    if (heroSpacer) heroSpacer.style.height = "0px";

    let chars = personaManifesto ? splitManifestoChars(personaManifesto) : [];
    gsap.set(chars, { opacity: 0.44 });

    const syncManifestoCharsForProgress = (p) => {
      if (!chars.length) return;
      const fillSpan = Math.max(0.001, STORY_MARKS.fillEnd - STORY_MARKS.manifestoStart);
      const localP = Math.max(0, Math.min(1, (p - STORY_MARKS.manifestoStart) / fillSpan));
      const total = chars.length;
      // Crisp hard step per character (terminal / brutalist switch, no soft gradient ramp)
      const filledCount = Math.floor(localP * total + 0.0001);
      for (let i = 0; i < total; i++) {
        chars[i].style.opacity = i < filledCount ? "1" : "0.44";
      }
    };

    const onDeskLangChange = () => {
      if (!personaManifesto) return;
      chars = splitManifestoChars(personaManifesto);
      const st = window.ScrollTrigger.getById("storyPin");
      syncManifestoCharsForProgress(st ? st.progress : 0);
    };
    window.addEventListener("portfolio:langchange", onDeskLangChange);
    gsap.set(projectsStage, { opacity: 0, scale: 0.88, pointerEvents: "none" });
    gsap.set(heroStage, { opacity: 1 });
    gsap.set(asciiWrap, { scale: 1 });
    heroStage.classList.remove("is-hidden");
    if (header) header.classList.remove("is-hero-gone");
    setActiveNav(null);

    const viewportPixelMask = createViewportPixelMask(projectsSection, "pixelDissolveCanvas", "projectsPixelMask");
    let lastIdx = 0;

    const storyTl = gsap.timeline({
      scrollTrigger: {
        id: "storyPin",
        trigger: storyStage,
        start: "top top",
        end: `+=${STORY_MARKS.total}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.3,
        onUpdate: (self) => {
          const p = self.progress;
          const heroGone = p >= STORY_MARKS.heroEnd;

          setHeroGoneState(heroGone);
          if (heroScrollAssist) heroScrollAssist.classList.toggle("is-hidden", p > 0.03);
          projectsStage.style.pointerEvents = p >= STORY_MARKS.heroEnd && p < STORY_MARKS.maskEnd ? "auto" : "none";

          if (!heroGone) {
            setActiveNav(null);
          } else if (p >= STORY_MARKS.projBeatsEnd + (STORY_MARKS.maskEnd - STORY_MARKS.projBeatsEnd) * 0.45) {
            setActiveNav("persona");
          } else {
            setActiveNav("proyectos");
          }

          if (typeof onProjectScrollIndex === "function") {
            const relProj = (p - STORY_MARKS.projInEnd) / STORY_MARKS.projBeatLen;
            const idx = Math.max(0, Math.min(PROJECT_COUNT - 1, Math.floor(relProj)));
            if (idx !== lastIdx) {
              lastIdx = idx;
              onProjectScrollIndex(idx);
            }
          }

          if (p <= STORY_MARKS.projBeatsEnd) {
            viewportPixelMask.render(0);
          } else if (p < STORY_MARKS.maskEnd) {
            const maskP = (p - STORY_MARKS.projBeatsEnd) / (STORY_MARKS.maskEnd - STORY_MARKS.projBeatsEnd);
            viewportPixelMask.render(maskP);
          } else {
            viewportPixelMask.render(1);
          }

          syncManifestoCharsForProgress(p);

          if (personaManifestoCta) {
            personaManifestoCta.classList.toggle("is-visible", p >= STORY_MARKS.fillEnd - 0.01);
          }
        }
      }
    });

    storyTl.to([heroEnzo, heroBio], { xPercent: -95, opacity: 0, ease: "power2.in", duration: STORY_MARKS.heroEnd * 0.8 }, 0);
    storyTl.to([heroRoles, heroNunez], { xPercent: 95, opacity: 0, ease: "power2.in", duration: STORY_MARKS.heroEnd * 0.8 }, 0);
    storyTl.to(asciiWrap, { scale: 28, ease: "power3.in", duration: STORY_MARKS.heroEnd }, 0);
    storyTl.to(heroStage, { opacity: 0, ease: "power1.in", duration: STORY_MARKS.heroEnd * 0.35 }, STORY_MARKS.heroEnd * 0.65);

    storyTl.fromTo(
      projectsStage,
      { scale: 0.88, opacity: 0 },
      { scale: 1, opacity: 1, ease: "power2.out", duration: STORY_MARKS.projInEnd - STORY_MARKS.heroEnd },
      STORY_MARKS.heroEnd
    );

    storyTl.to({}, { duration: 1 - STORY_MARKS.projInEnd }, STORY_MARKS.projInEnd);

    // ----------------------------------------------------------------------
    // 1B. UNIFIED CENTERED STAGE: PERSONA CARDS -> EXPERIENCIA PIXEL HANDOFF
    //     1) Hold cards + play note visible
    //     2) Dissolve ONLY the 3 cards in pixels + fade play note to 0
    //     3) The instant cards reach 0 -> immediately assemble centered Experiencia in pixels!
    //     4) Brief hold -> release into normal scroll toward Herramientas
    // ----------------------------------------------------------------------
    const cardMasks = [];
    const expMasks = [];
    if (cardsExpStage && personaCards && expSection) {
      const cards = Array.from(personaCards.querySelectorAll(".hud-window"));
      cards.forEach((card, i) => {
        cardMasks.push(
          createElementPixelMask(card, {
            mode: "dissolve",
            tileSize: PIXEL_CONFIG.elementTileSize,
            seed: 21 + i * 29
          })
        );
      });

      const expTargets = [
        document.getElementById("expTitle"),
        document.getElementById("expRoster"),
        document.getElementById("expDetailPanel")
      ].filter(Boolean);

      expTargets.forEach((el, i) => {
        const mask = createElementPixelMask(el, {
          mode: "assemble",
          tileSize: i === 0 ? 18 : PIXEL_CONFIG.elementTileSize,
          seed: 71 + i * 31
        });
        mask.render(0);
        expMasks.push(mask);
      });

      expSection.style.pointerEvents = "none";

      let cardsIntroPlayed = false;
      const firstPillar = personaCards.querySelector('.hud-window[data-window="multifacetico"]');
      const stopGhostHint = () => {
        if (firstPillar) firstPillar.classList.remove("is-hinting");
      };
      personaCards.addEventListener("pointerdown", stopGhostHint, { once: true });

      window.ScrollTrigger.create({
        id: "cardsExpPin",
        trigger: cardsExpStage,
        start: "top top",
        end: `+=${CARDS_EXP_MARKS.total}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 0,
        scrub: 0.25,
        onEnter: () => {
          if (cardsIntroPlayed) return;
          cardsIntroPlayed = true;
          gsap.fromTo(
            cards,
            { y: 22, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.12,
              ease: "power2.out",
              clearProps: "transform,opacity",
              onComplete: () => {
                if (firstPillar) {
                  firstPillar.classList.add("is-hinting");
                  setTimeout(stopGhostHint, 1850);
                }
              }
            }
          );
        },
        onUpdate: (self) => {
          const p = self.progress;

          if (p < CARDS_EXP_MARKS.holdEnd) {
            // Phase 1: Cards + Play note cleanly readable & draggable
            personaCards.classList.remove("is-dissolved");
            expSection.style.pointerEvents = "none";
            if (personaPlayFooter) personaPlayFooter.style.opacity = "1";
            cardMasks.forEach((m) => m.render(0));
            expMasks.forEach((m) => m.render(0));
            setActiveNav("persona");
          } else if (p < CARDS_EXP_MARKS.assembleEnd) {
            // Phase 2 & 3 (Overlapped): Dissolve the 3 cards; at 70% dissolution of the last card
            // (right side), immediately start pixel-assembling Experiencia's left side (title + roster),
            // then right-side readout once the right card finishes evaporating (zero dead purple gap!)
            if (p < CARDS_EXP_MARKS.dissolveEnd) {
              const dP = (p - CARDS_EXP_MARKS.holdEnd) / (CARDS_EXP_MARKS.dissolveEnd - CARDS_EXP_MARKS.holdEnd);
              personaCards.classList.remove("is-dissolved");
              if (personaPlayFooter) personaPlayFooter.style.opacity = String(Math.max(0, 1 - dP * 1.25));
              cardMasks.forEach((m, i) => {
                const start = i * 0.12;
                const local = Math.max(0, Math.min(1, (dP - start) / 0.76));
                m.render(local);
              });
            } else {
              personaCards.classList.add("is-dissolved");
              if (personaPlayFooter) personaPlayFooter.style.opacity = "0";
              cardMasks.forEach((m) => m.render(1));
            }

            if (p < CARDS_EXP_MARKS.assembleStart) {
              expSection.style.pointerEvents = "none";
              expMasks.forEach((m) => m.render(0));
              setActiveNav("persona");
            } else {
              const aP = (p - CARDS_EXP_MARKS.assembleStart) / (CARDS_EXP_MARKS.assembleEnd - CARDS_EXP_MARKS.assembleStart);
              expSection.style.pointerEvents = aP > 0.12 ? "auto" : "none";
              // expTargets: [0: expTitle (top-left), 1: expRoster (left), 2: expDetailPanel (right)]
              const expStarts = [0, 0.02, 0.24];
              const expSpans = [0.66, 0.70, 0.76];
              expMasks.forEach((m, i) => {
                const start = expStarts[i] ?? i * 0.1;
                const span = expSpans[i] ?? 0.76;
                const local = Math.max(0, Math.min(1, (aP - start) / span));
                m.render(local);
              });
              setActiveNav(p >= CARDS_EXP_MARKS.dissolveEnd ? "experiencia" : "persona");
            }
          } else {
            // Phase 4: Experiencia 100% assembled & interactive before releasing into normal scroll
            personaCards.classList.add("is-dissolved");
            expSection.style.pointerEvents = "auto";
            if (personaPlayFooter) personaPlayFooter.style.opacity = "0";
            cardMasks.forEach((m) => m.render(1));
            expMasks.forEach((m) => m.render(1));
            setActiveNav("experiencia");
          }
        }
      });
    }

    // ----------------------------------------------------------------------
    // 1C. DESKTOP HERRAMIENTAS STAGGERED AUTO-CASCADE (all 3 rows in scale)
    // ----------------------------------------------------------------------
    const deskChipMasks = [];
    if (herramientasSection) {
      const rows = Array.from(herramientasSection.querySelectorAll("[data-loadout-row]"));
      const titleCrumb = document.getElementById("herramientasTitle");
      if (titleCrumb) gsap.set(titleCrumb, { opacity: 0, y: 12 });

      const rowData = rows.map((row, rowIdx) => {
        const line = row.querySelector(".loadout-line");
        const scrambles = Array.from(row.querySelectorAll("[data-scramble]"));
        const chips = Array.from(row.querySelectorAll(".loadout-chip"));
        if (line) gsap.set(line, { scaleX: 0 });
        scrambles.forEach((s) => gsap.set(s, { opacity: 0 }));
        const masks = chips.map((chip, cIdx) => {
          const m = createElementPixelMask(chip, {
            mode: "assemble",
            tileSize: PIXEL_CONFIG.chipTileSize,
            seed: 131 + rowIdx * 41 + cIdx * 13
          });
          m.render(0);
          deskChipMasks.push(m);
          return m;
        });
        return { line, scrambles, masks };
      });

      let played = false;
      window.ScrollTrigger.create({
        id: "herramientasCascadeDesk",
        trigger: herramientasSection,
        start: "top 82%",
        once: true,
        onEnter: () => {
          if (played) return;
          played = true;
          const tl = gsap.timeline();
          if (titleCrumb) tl.to(titleCrumb, { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" }, 0);
          rowData.forEach(({ line, scrambles, masks }, rowIdx) => {
            const rowStart = 0.08 + rowIdx * 0.46;
            if (line) tl.to(line, { scaleX: 1, duration: 0.34, ease: "power3.out" }, rowStart);
            tl.call(() => {
              scrambles.forEach((el) => {
                gsap.set(el, { opacity: 1 });
                scrambleText(el, 460);
              });
            }, null, rowStart + 0.16);
            masks.forEach((mask, cIdx) => {
              const proxy = { v: 0 };
              tl.to(proxy, {
                v: 1,
                duration: 0.32,
                ease: "power2.out",
                onUpdate: () => mask.render(proxy.v),
                onComplete: () => mask.render(1)
              }, rowStart + 0.28 + cIdx * 0.055);
            });
          });
        }
      });
    }

    // ----------------------------------------------------------------------
    // 1D. DESKTOP BONUS DRAGGABLE STAT CARDS — PIXEL-ASSEMBLE ENTRANCE
    // ----------------------------------------------------------------------
    const deskBonusMasks = [];
    if (bonusSection) {
      const bTitle = document.getElementById("bonusTitle");
      const bCards = Array.from(bonusSection.querySelectorAll(".hud-window"));
      if (bTitle) gsap.set(bTitle, { opacity: 0, y: 12 });

      bCards.forEach((card, i) => {
        const m = createElementPixelMask(card, {
          mode: "assemble",
          tileSize: PIXEL_CONFIG.elementTileSize,
          seed: 211 + i * 37
        });
        m.render(0);
        deskBonusMasks.push(m);
      });

      let playedBonus = false;
      window.ScrollTrigger.create({
        id: "bonusPixelDesk",
        trigger: bonusSection,
        start: "top 82%",
        once: true,
        onEnter: () => {
          if (playedBonus) return;
          playedBonus = true;
          const tl = gsap.timeline();
          if (bTitle) tl.to(bTitle, { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" }, 0);
          deskBonusMasks.forEach((mask, i) => {
            const proxy = { v: 0 };
            tl.to(proxy, {
              v: 1,
              duration: 0.45,
              ease: "power2.out",
              onUpdate: () => mask.render(proxy.v),
              onComplete: () => mask.render(1)
            }, 0.1 + i * 0.15);
          });
        }
      });
    }

    window.ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("portfolio:langchange", onDeskLangChange);
      viewportPixelMask.destroy();
      cardMasks.forEach((m) => m.destroy());
      expMasks.forEach((m) => m.destroy());
      deskChipMasks.forEach((m) => m.destroy());
      deskBonusMasks.forEach((m) => m.destroy());
      if (heroSpacer) heroSpacer.style.height = "";
      if (personaCards) personaCards.classList.remove("is-dissolved");
      if (personaPlayFooter) personaPlayFooter.style.opacity = "";
      if (expSection) expSection.style.pointerEvents = "";
      gsap.set(projectsStage, { clearProps: "opacity,transform,pointerEvents" });
      gsap.set([heroStage, asciiWrap, heroEnzo, heroBio, heroRoles, heroNunez], { clearProps: "all" });
      if (personaManifesto) gsap.set(personaManifesto.querySelectorAll(".manifesto-char"), { clearProps: "opacity" });
      heroStage.classList.remove("is-hidden");
      if (header) header.classList.remove("is-hero-gone");
    };
  });

  // ------------------------------------------------------------------------
  // 2. MOBILE MOTION: Hero Zoom + Manifesto Fill + Per-Row Herramientas + Per-Card Bonus
  // ------------------------------------------------------------------------
  mm.add("(prefers-reduced-motion: no-preference) and (max-width: 959px)", () => {
    if (!heroSpacer || !heroStage || !asciiWrap || !window.ScrollTrigger) return;

    heroSpacer.style.height = "";
    gsap.set(heroStage, { opacity: 1 });
    gsap.set(asciiWrap, { scale: 1 });
    heroStage.classList.remove("is-hidden");
    if (header) header.classList.remove("is-hero-gone");
    setActiveNav(null);

    const mobTl = gsap.timeline({
      scrollTrigger: {
        id: "heroMobileZoom",
        trigger: heroSpacer,
        start: "top top",
        end: "bottom top",
        scrub: 0.35,
        onUpdate: (self) => {
          const heroGone = self.progress >= 0.78;
          setHeroGoneState(heroGone);
          if (!heroGone) setActiveNav(null);
          if (heroScrollAssist) heroScrollAssist.classList.toggle("is-hidden", self.progress > 0.04);
        }
      }
    });

    mobTl.to([heroEnzo, heroBio], { xPercent: -85, opacity: 0, ease: "power2.in", duration: 0.56 }, 0);
    mobTl.to([heroRoles, heroNunez], { xPercent: 85, opacity: 0, ease: "power2.in", duration: 0.56 }, 0);
    mobTl.to(asciiWrap, { scale: 12, ease: "power3.in", duration: 0.78 }, 0);
    mobTl.to(heroStage, { opacity: 0, ease: "power1.in", duration: 0.22 }, 0.56);

    if (projectsStage) {
      mobTl.fromTo(projectsStage, { scale: 0.94, opacity: 0.15 }, { scale: 1, opacity: 1, ease: "power2.out", duration: 0.26 }, 0.74);
    }

    let mobManifestoChars = personaManifesto ? splitManifestoChars(personaManifesto) : [];
    const syncMobManifesto = (p) => {
      const total = mobManifestoChars.length;
      if (!total) return;
      const clamped = Math.max(0, Math.min(1, p));
      const filledCount = Math.floor(clamped * total + 0.0001);
      for (let i = 0; i < total; i++) {
        mobManifestoChars[i].style.opacity = i < filledCount ? "1" : "0.44";
      }
    };
    let mobManifestoSt = null;
    if (personaManifesto) {
      syncMobManifesto(0);
      mobManifestoSt = window.ScrollTrigger.create({
        trigger: personaManifesto,
        start: "top 82%",
        end: "bottom 42%",
        onUpdate: (self) => {
          syncMobManifesto(self.progress);
          if (personaManifestoCta) personaManifestoCta.classList.toggle("is-visible", self.progress >= 0.85);
        }
      });
    }
    const onMobLangChange = () => {
      if (!personaManifesto) return;
      mobManifestoChars = splitManifestoChars(personaManifesto);
      syncMobManifesto(mobManifestoSt ? mobManifestoSt.progress : 1);
    };
    window.addEventListener("portfolio:langchange", onMobLangChange);

    // Mobile Herramientas: Trigger EACH row individually as it enters viewport!
    const mobChipMasks = [];
    if (herramientasSection) {
      const rows = Array.from(herramientasSection.querySelectorAll("[data-loadout-row]"));
      rows.forEach((row, rowIdx) => {
        const line = row.querySelector(".loadout-line");
        const scrambles = Array.from(row.querySelectorAll("[data-scramble]"));
        const chips = Array.from(row.querySelectorAll(".loadout-chip"));

        if (line) gsap.set(line, { scaleX: 0 });
        scrambles.forEach((s) => gsap.set(s, { opacity: 0 }));
        const masks = chips.map((chip, cIdx) => {
          const m = createElementPixelMask(chip, {
            mode: "assemble",
            tileSize: PIXEL_CONFIG.chipTileSize,
            seed: 131 + rowIdx * 41 + cIdx * 13
          });
          m.render(0);
          mobChipMasks.push(m);
          return m;
        });

        let rowPlayed = false;
        window.ScrollTrigger.create({
          trigger: row,
          start: "top 86%",
          once: true,
          onEnter: () => {
            if (rowPlayed) return;
            rowPlayed = true;
            const tl = gsap.timeline();
            if (line) tl.to(line, { scaleX: 1, duration: 0.34, ease: "power3.out" }, 0);
            tl.call(() => {
              scrambles.forEach((el) => {
                gsap.set(el, { opacity: 1 });
                scrambleText(el, 440);
              });
            }, null, 0.14);
            masks.forEach((mask, cIdx) => {
              const proxy = { v: 0 };
              tl.to(proxy, {
                v: 1,
                duration: 0.32,
                ease: "power2.out",
                onUpdate: () => mask.render(proxy.v),
                onComplete: () => mask.render(1)
              }, 0.24 + cIdx * 0.055);
            });
          }
        });
      });
    }

    // Mobile Bonus: Pixel-assemble each stat card as it enters viewport!
    const mobBonusMasks = [];
    if (bonusSection) {
      const bCards = Array.from(bonusSection.querySelectorAll(".hud-window"));
      bCards.forEach((card, i) => {
        const m = createElementPixelMask(card, {
          mode: "assemble",
          tileSize: PIXEL_CONFIG.elementTileSize,
          seed: 211 + i * 37
        });
        m.render(0);
        mobBonusMasks.push(m);

        let cardPlayed = false;
        window.ScrollTrigger.create({
          trigger: card,
          start: "top 88%",
          once: true,
          onEnter: () => {
            if (cardPlayed) return;
            cardPlayed = true;
            const proxy = { v: 0 };
            gsap.to(proxy, {
              v: 1,
              duration: 0.42,
              ease: "power2.out",
              onUpdate: () => m.render(proxy.v),
              onComplete: () => m.render(1)
            });
          }
        });
      });
    }

    window.ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("portfolio:langchange", onMobLangChange);
      mobChipMasks.forEach((m) => m.destroy());
      mobBonusMasks.forEach((m) => m.destroy());
      gsap.set([heroStage, asciiWrap, heroEnzo, heroBio, heroRoles, heroNunez, projectsStage], { clearProps: "all" });
      if (personaManifesto) gsap.set(personaManifesto.querySelectorAll(".manifesto-char"), { clearProps: "opacity" });
      heroStage.classList.remove("is-hidden");
      if (header) header.classList.remove("is-hero-gone");
    };
  });

  // ------------------------------------------------------------------------
  // 3. SUBTLE SECTION REVEALS (Case Studies & fallback reveals)
  // ------------------------------------------------------------------------
  mm.add(
    {
      motionOK: "(prefers-reduced-motion: no-preference)",
      reduced: "(prefers-reduced-motion: reduce)"
    },
    (context) => {
      const { motionOK } = context.conditions;
      const reveals = gsap.utils.toArray("[data-reveal]").filter((el) => !el.classList.contains("altafid-module"));
      if (reveals.length && window.ScrollTrigger) {
        reveals.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.25, y: motionOK ? 16 : 0 },
            {
              opacity: 1,
              y: 0,
              duration: motionOK ? 0.42 : 0.14,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                once: true,
                fastScrollEnd: true
              }
            }
          );
        });
        window.ScrollTrigger.refresh();
      }
    }
  );

  if (window.ScrollTrigger) {
    window.addEventListener("load", () => window.ScrollTrigger.refresh(), { once: true });
  }
}
