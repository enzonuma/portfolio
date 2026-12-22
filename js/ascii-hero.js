/* ==========================================================================
   V3 INTERACTIVE ASCII PORTRAIT ENGINE
   Converts assets/enzo-portrait.png into a crisp black ASCII character field
   tuned for facial detail (eyes + smile), responsive on desktop & mobile,
   with 60fps radial pointer/touch repulsion that sleeps when idle.
   ========================================================================== */

const RAMP = " .',:;+xoa%8MW#@"; // Lightest (background/teeth) -> Darkest (eyes/cap/jacket)

export function initAsciiHero() {
  const canvas = document.getElementById("asciiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reduceMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const img = new Image();
  img.src = "assets/enzo-portrait.png";

  let cells = [];
  let fontSize = 10;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;

  const pointer = { x: -9999, y: -9999, active: false };

  function samplePortrait() {
    const stageEl = document.getElementById("heroStage");
    const rect = stageEl ? stageEl.getBoundingClientRect() : null;
    width = Math.max(320, Math.round(rect && rect.width ? rect.width : window.innerWidth));
    height = Math.max(420, Math.round(Math.max(rect && rect.height ? rect.height : 0, window.innerHeight)));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isMobile = width < 768;
    fontSize = isMobile ? 9 : width < 1200 ? 10 : 11;
    const cellW = fontSize * 0.62;
    const cellH = fontSize * 1.02;
    const cols = Math.ceil(width / cellW);
    const rows = Math.ceil(height / cellH);

    // Offscreen sampling canvas matching ASCII grid
    const off = document.createElement("canvas");
    off.width = cols;
    off.height = rows;
    const octx = off.getContext("2d", { willReadFrequently: true });

    // Fill with bright white background so areas outside photo become sparse dots
    octx.fillStyle = "#f4f4f4";
    octx.fillRect(0, 0, cols, rows);

    // Compute aspect-corrected placement — bold & close on both mobile and full-width desktop
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const gridRealW = cols * cellW;
    const gridRealH = rows * cellH;
    const targetH = isMobile ? gridRealH * 1.12 : gridRealH * 1.08;
    const targetW = targetH * imgAspect;
    const drawW = targetW / cellW;
    const drawH = targetH / cellH;
    const drawX = (cols - drawW) / 2;
    const drawY = isMobile ? (rows - drawH) * 0.88 : (rows - drawH) * 0.96;

    octx.drawImage(img, drawX, drawY, drawW, drawH);
    const { data } = octx.getImageData(0, 0, cols, rows);

    cells = [];
    const lastIdx = RAMP.length - 1;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = (r * cols + c) * 4;
        const rawLum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;

        // Contrast S-curve tuned so eyes/eyebrows stay crisp dark and teeth/smile stay clearly defined
        let darkness = 1 - rawLum;
        // Subtle background dot texture everywhere (matches new-hero-portfolio.png)
        let ch = ".";
        let alpha = 0.42;

        if (darkness > 0.14) {
          // Boost facial midtone contrast around eyes, nose, and smile perimeter
          const boosted = Math.min(1, Math.max(0, (darkness - 0.12) * 1.24));
          const curved = Math.pow(boosted, 0.92);
          const idx = Math.min(lastIdx, Math.max(1, Math.round(curved * lastIdx)));
          ch = RAMP[idx];
          alpha = 0.56 + curved * 0.4;
        }

        cells.push({
          bx: c * cellW + cellW * 0.5,
          by: r * cellH + cellH * 0.5,
          x: c * cellW + cellW * 0.5,
          y: r * cellH + cellH * 0.5,
          ch,
          alpha
        });
      }
    }

    drawFrame(true);
  }

  function drawFrame(forceStatic = false) {
    ctx.clearRect(0, 0, width, height);
    ctx.font = `700 ${fontSize}px Inconsolata, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const radius = width < 768 ? 96 : 138;
    const radiusSq = radius * radius;
    const maxPush = width < 768 ? 24 : 36;
    const allowMotion = !forceStatic && !reduceMotion();
    let stillMoving = false;

    const highContrast = document.documentElement.dataset.theme === "high-contrast";
    const inkRgb = highContrast ? "244, 241, 234" : "11, 1, 16";

    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      let tx = cell.bx;
      let ty = cell.by;

      if (allowMotion && pointer.active) {
        const dx = cell.bx - pointer.x;
        const dy = cell.by - pointer.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < radiusSq && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const falloff = Math.pow(1 - dist / radius, 1.55);
          const push = falloff * maxPush;
          tx = cell.bx + (dx / dist) * push;
          ty = cell.by + (dy / dist) * push;
        }
      }

      if (allowMotion) {
        const vx = (tx - cell.x) * 0.2;
        const vy = (ty - cell.y) * 0.2;
        cell.x += vx;
        cell.y += vy;
        if (Math.abs(tx - cell.x) > 0.12 || Math.abs(ty - cell.y) > 0.12) {
          stillMoving = true;
        } else {
          cell.x = tx;
          cell.y = ty;
        }
      } else {
        cell.x = cell.bx;
        cell.y = cell.by;
      }

      const drawAlpha = highContrast ? Math.min(0.95, cell.alpha * 0.92) : cell.alpha;
      ctx.fillStyle = `rgba(${inkRgb}, ${drawAlpha.toFixed(2)})`;
      ctx.fillText(cell.ch, cell.x, cell.y);
    }

    if (stillMoving || (allowMotion && pointer.active)) {
      rafId = requestAnimationFrame(() => drawFrame(false));
    } else {
      rafId = null;
    }
  }

  function wakeLoop() {
    if (reduceMotion()) return;
    if (!rafId) {
      rafId = requestAnimationFrame(() => drawFrame(false));
    }
  }

  function updatePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.x = (clientX - rect.left) * (width / rect.width);
    pointer.y = (clientY - rect.top) * (height / rect.height);
    pointer.active = true;
    wakeLoop();
  }

  // Listen on stage so radial repulsion works even over corner text
  const stage = document.getElementById("heroStage") || canvas;
  stage.addEventListener("pointermove", (e) => {
    updatePointer(e.clientX, e.clientY);
  }, { passive: true });

  stage.addEventListener("pointerleave", () => {
    pointer.active = false;
    wakeLoop();
  }, { passive: true });

  stage.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches[0]) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  stage.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  stage.addEventListener("touchend", () => {
    pointer.active = false;
    wakeLoop();
  }, { passive: true });

  let resizeTimer = null;
  const scheduleResample = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (img.complete && img.naturalWidth) samplePortrait();
    }, 150);
  };
  window.addEventListener("resize", scheduleResample, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", scheduleResample, { passive: true });
  }

  window.addEventListener("portfolio:themechange", () => {
    if (cells.length) drawFrame(true);
  });

  img.addEventListener("load", () => {
    const start = () => samplePortrait();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
    } else {
      start();
    }
  });
}
