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
  projectsPerItemPx: 720,        // Scroll por cada proyecto destacado (x4 = 2880px)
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
  const sProjBeatsEnd = sProjInEnd + SCROLL_CONFIG.projectsPerItemPx * 4;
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
  const clamped = Math.max(0, Math.min(3, idx));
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

  const pauseBtn = document.getElementById("preloaderPause");
  const skipBtn = document.getElementById("preloaderSkip");
  const marquee = preloader.querySelector(".preloader-marquee");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = sessionStorage.getItem("v3_preloader_seen") === "1";

  let dismissed = false;

  const finish = (instant = false) => {
    if (dismissed) return;
    dismissed = true;
    sessionStorage.setItem("v3_preloader_seen", "1");

    if (window.gsap && !reduce && !instant) {
      window.gsap.to(preloader, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.55,
        ease: "power3.inOut",
        onComplete: () => {
          preloader.classList.add("is-done");
          preloader.setAttribute("aria-hidden", "true");
        }
      });
    } else {
      preloader.style.opacity = "0";
      preloader.style.transition = instant ? "none" : "opacity 160ms ease";
      setTimeout(() => {
        preloader.classList.add("is-done");
        preloader.setAttribute("aria-hidden", "true");
      }, instant ? 0 : 170);
    }
  };

  if (seen) {
    finish(true);
    return;
  }

  if (pauseBtn && marquee) {
    pauseBtn.addEventListener("click", () => {
      const paused = marquee.classList.toggle("is-paused");
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.textContent = paused ? "Reanudar" : "Pausar";
    });
  }

  if (skipBtn) skipBtn.addEventListener("click", () => finish(false));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !dismissed) finish(false);
  }, { once: true });

  const delay = reduce ? 220 : 900;
  Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((res) => setTimeout(res, delay))
  ]).then(() => {
    setTimeout(() => finish(false), reduce ? 60 : 340);
  });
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
            const idx = Math.max(0, Math.min(3, Math.floor(relProj)));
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
