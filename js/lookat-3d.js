/* ==========================================================================
   V5.5 3D COCKPIT HUD LOOK-AT ENGINE (60FPS GPU COMPOSITED)
   - Approved preset: Medio / Cockpit (±6.5°), looking toward cursor (Visor)
   - Targets:
       1. Hero giant display words (.hero-giant__tilt inside #heroEnzo / #heroNunez)
       2. Projects HUD folder stack (#folderStack) & preview stage (#previewStage)
       3. Persona Pillar cards (#windowsCanvas .hud-window)
       4. Bonus Stat cards (#bonusCanvas .hud-window)
   - Zero transform conflict:
       * Hero words use inner .hero-giant__tilt span (GSAP animates parent xPercent)
       * Draggable windows compose via CSS vars (--tilt-rx / --tilt-ry) alongside
         windows.js drag vars (--drag-x / --drag-y) and smoothly pause while dragging
   - Auto-disabled on touch devices, < 960px, and prefers-reduced-motion: reduce
   - Auto-sleeps RAF when idle (0% CPU at rest)
   ========================================================================== */

export const LOOKAT_CONFIG = {
  maxDeg: 6.5,         // Intensidad Medio / Cockpit (±6.5°) — cambia aquí para ajustar el giro
  heroMaxDeg: 5.2,     // Ligeramente más contenido en display 360px ("enzo" / "núñez")
  direction: 1,        // 1 = Mira hacia el mouse (Visor Cockpit) | -1 = Se inclina alejándose
  smoothing: 0.095,    // Suavizado 60fps (menor = más pesado, mayor = más reactivo)
  perspective: 1150,   // Profundidad de perspectiva 3D (px)
  translateShift: 3.5  // Micro-desplazamiento paralaje (px) en Proyectos / Hero
};

export function initLookAt3D() {
  if (typeof window === "undefined") return;

  const canHoverFine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHoverFine || reduceMotion) return;

  const targets = [];

  const register = (el, { mode = "direct", maxDeg = LOOKAT_CONFIG.maxDeg, shift = LOOKAT_CONFIG.translateShift } = {}) => {
    if (!el) return;
    targets.push({
      el,
      mode, // "direct" sets style.transform | "vars" sets --tilt-rx / --tilt-ry for draggable windows
      maxDeg,
      shift,
      rect: null,
      rx: 0,
      ry: 0,
      tx: 0,
      ty: 0
    });
  };

  // 1. Hero display words (inner span keeps GSAP xPercent scroll animation 100% conflict-free!)
  document.querySelectorAll("#heroEnzo .hero-giant__tilt, #heroNunez .hero-giant__tilt").forEach((el) => {
    register(el, { mode: "direct", maxDeg: LOOKAT_CONFIG.heroMaxDeg, shift: 4 });
  });

  // 2. Projects HUD folder stack + preview stage
  register(document.getElementById("folderStack"), { mode: "direct", maxDeg: LOOKAT_CONFIG.maxDeg, shift: LOOKAT_CONFIG.translateShift });
  register(document.querySelector(".preview-stage"), { mode: "direct", maxDeg: LOOKAT_CONFIG.maxDeg * 0.88, shift: LOOKAT_CONFIG.translateShift });

  // 3 & 4. Persona Pillars + Bonus Stat draggable windows (CSS var composition with windows.js)
  document.querySelectorAll("#windowsCanvas .hud-window, #bonusCanvas .hud-window").forEach((win) => {
    register(win, { mode: "vars", maxDeg: LOOKAT_CONFIG.maxDeg, shift: 0 });
  });

  if (!targets.length) return;

  let pointerActive = false;
  let mouseX = window.innerWidth * 0.5;
  let mouseY = window.innerHeight * 0.5;
  let rafId = 0;
  let rectsDirty = true;

  const isDesktop = () => window.innerWidth >= 960;

  function markRectsDirty() {
    rectsDirty = true;
  }

  function refreshRectsIfNeeded() {
    if (!rectsDirty) return;
    rectsDirty = false;
    for (let i = 0; i < targets.length; i++) {
      targets[i].rect = targets[i].el.getBoundingClientRect();
    }
  }

  function applyState(t) {
    if (t.mode === "vars") {
      t.el.style.setProperty("--tilt-rx", `${t.rx.toFixed(2)}deg`);
      t.el.style.setProperty("--tilt-ry", `${t.ry.toFixed(2)}deg`);
    } else {
      if (Math.abs(t.rx) < 0.01 && Math.abs(t.ry) < 0.01 && Math.abs(t.tx) < 0.05 && Math.abs(t.ty) < 0.05) {
        t.el.style.transform = "";
      } else {
        t.el.style.transform =
          `perspective(${LOOKAT_CONFIG.perspective}px) ` +
          `translate3d(${t.tx.toFixed(2)}px, ${t.ty.toFixed(2)}px, 0) ` +
          `rotateX(${t.rx.toFixed(2)}deg) rotateY(${t.ry.toFixed(2)}deg)`;
      }
    }
  }

  function tick() {
    rafId = 0;
    const desk = isDesktop();
    if (desk && pointerActive) refreshRectsIfNeeded();
    const vw = Math.max(320, window.innerWidth);
    const vh = Math.max(320, window.innerHeight);
    let needsMore = false;

    for (let i = 0; i < targets.length; i++) {
      const t = targets[i];
      let targetRx = 0;
      let targetRy = 0;
      let targetTx = 0;
      let targetTy = 0;

      const isDragging = t.el.classList.contains("is-dragging");
      if (desk && pointerActive && !isDragging) {
        const r = t.rect || (t.rect = t.el.getBoundingClientRect());
        const inView = r.width > 0 && r.height > 0 && r.bottom > -80 && r.top < vh + 80;
        if (inView) {
          const cx = r.left + r.width * 0.5;
          const cy = r.top + r.height * 0.5;
          const dx = Math.max(-1, Math.min(1, (mouseX - cx) / (vw * 0.55)));
          const dy = Math.max(-1, Math.min(1, (mouseY - cy) / (vh * 0.55)));

          // Concave Visor Look-At:
          // Cursor to the right of left element (dx > 0) -> rotateY(+deg) facing cursor
          // Cursor above element (dy < 0) -> rotateX(+deg) looking slightly upward
          targetRy = dx * t.maxDeg * LOOKAT_CONFIG.direction;
          targetRx = -dy * t.maxDeg * 0.85 * LOOKAT_CONFIG.direction;
          targetTx = dx * t.shift * LOOKAT_CONFIG.direction;
          targetTy = dy * t.shift * 0.75 * LOOKAT_CONFIG.direction;
        }
      }

      const k = isDragging ? 0.35 : LOOKAT_CONFIG.smoothing;
      t.rx += (targetRx - t.rx) * k;
      t.ry += (targetRy - t.ry) * k;
      t.tx += (targetTx - t.tx) * k;
      t.ty += (targetTy - t.ty) * k;

      const delta =
        Math.abs(targetRx - t.rx) +
        Math.abs(targetRy - t.ry) +
        Math.abs(targetTx - t.tx) +
        Math.abs(targetTy - t.ty);

      if (delta > 0.025) {
        needsMore = true;
      } else if (!pointerActive || !desk || isDragging) {
        t.rx = 0;
        t.ry = 0;
        t.tx = 0;
        t.ty = 0;
      }

      applyState(t);
    }

    if (needsMore) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function wake() {
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    pointerActive = true;
    mouseX = e.clientX;
    mouseY = e.clientY;
    wake();
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    pointerActive = false;
    wake();
  });

  window.addEventListener("scroll", markRectsDirty, { passive: true });
  window.addEventListener("resize", markRectsDirty, { passive: true });
  window.addEventListener("pointerup", markRectsDirty, { passive: true });

  window.addEventListener("blur", () => {
    pointerActive = false;
    wake();
  });

  window.addEventListener("scroll", () => {
    if (pointerActive) wake();
  }, { passive: true });

  window.addEventListener("resize", wake, { passive: true });
}
