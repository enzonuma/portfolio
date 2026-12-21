/* ==========================================================================
   V3 PIXEL MASK & CYBER-SCRAMBLE ENGINE (v4.3 — 60fps GPU SVG Mask + Sparks)
   - True transparent SVG pixel masking (reveals underlying content in place!)
   - Element-scoped pixel dissolve/assemble (Cards -> Experiencia & Herramientas)
   - White (#FFFFFF) + Orange (#FD5800) + Dark Purple (#190221) pixel sparks
   - Cyber-glyph text scramble for Herramientas headers
   ========================================================================== */

/**
 * CONFIGURACIÓN DE PÍXELES (ajusta aquí el tamaño de los cuadrados y colores)
 */
export const PIXEL_CONFIG = {
  viewportTileSize: 48, // Tamaño (px) de cuadrados en transición Proyectos -> Persona
  elementTileSize: 28,  // Tamaño (px) de cuadrados en Cards y Experiencia
  chipTileSize: 16,     // Tamaño (px) de cuadrados en chips de Herramientas
  sparkColors: [
    "#FFFFFF", // Blanco (destello)
    "#FD5800", // Naranja marca
    "#FF7126", // Naranja brillante
    "#190221"  // Morado oscuro HUD
  ]
};

const HIGH_CONTRAST_SPARKS = ["#F4F1EA", "#B8B3A8", "#5E5A52", "#0D0D0D"];

function getActiveSparkColors() {
  return document.documentElement.dataset.theme === "high-contrast"
    ? HIGH_CONTRAST_SPARKS
    : PIXEL_CONFIG.sparkColors;
}

const SVG_NS = "http://www.w3.org/2000/svg";
let maskCounter = 0;

function hash(x, y, seed) {
  let n = Math.imul(x + seed * 37, 374761393) + Math.imul(y + seed * 17, 668265263);
  n = (n ^ (n >>> 13)) * 1274126177;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function getDefsContainer() {
  let svg = document.getElementById("pixelMaskDefs");
  if (!svg) {
    svg = document.createElementNS(SVG_NS, "svg");
    svg.id = "pixelMaskDefs";
    svg.setAttribute("class", "pixel-mask-defs");
    svg.setAttribute("aria-hidden", "true");
    svg.appendChild(document.createElementNS(SVG_NS, "defs"));
    document.body.appendChild(svg);
  }
  return svg.querySelector("defs");
}

/**
 * True viewport-level SVG pixel mask that punches transparent square holes
 * through `targetEl` (#proyectos) to reveal `#persona` ALREADY centered behind it!
 */
export function createViewportPixelMask(targetEl, sparkCanvasId = "pixelDissolveCanvas", maskId = "projectsPixelMask") {
  const defs = getDefsContainer();
  const canvas = document.getElementById(sparkCanvasId);
  const ctx = canvas ? canvas.getContext("2d", { alpha: true }) : null;

  if (!targetEl || !defs) {
    return { render() {}, clear() {}, destroy() {} };
  }

  let maskEl = document.getElementById(maskId);
  if (maskEl) maskEl.remove();

  maskEl = document.createElementNS(SVG_NS, "mask");
  maskEl.id = maskId;
  maskEl.setAttribute("maskUnits", "objectBoundingBox");
  maskEl.setAttribute("maskContentUnits", "objectBoundingBox");
  defs.appendChild(maskEl);

  let cols = 0;
  let rows = 0;
  let tileW = 48;
  let tileH = 48;
  let tiles = [];
  let isMasked = false;
  let sparksActive = false;

  function buildGrid() {
    const w = Math.max(320, window.innerWidth);
    const h = Math.max(320, window.innerHeight);
    const size = PIXEL_CONFIG.viewportTileSize;
    cols = Math.max(12, Math.round(w / size));
    rows = Math.max(8, Math.round(h / size));
    tileW = w / cols;
    tileH = h / rows;

    if (canvas) {
      canvas.width = w;
      canvas.height = h;
    }

    maskEl.textContent = "";
    tiles = [];

    const cellW = 1 / cols;
    const cellH = 1 / rows;
    // Slight overlap prevents hairline seams between masked squares
    const overlapX = cellW * 0.04;
    const overlapY = cellH * 0.04;
    const frag = document.createDocumentFragment();

    for (let r = 0; r < rows; r++) {
      const ny = r / Math.max(1, rows - 1);
      for (let c = 0; c < cols; c++) {
        const nx = c / Math.max(1, cols - 1);
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("x", (c * cellW).toFixed(5));
        rect.setAttribute("y", (r * cellH).toFixed(5));
        rect.setAttribute("width", (cellW + overlapX).toFixed(5));
        rect.setAttribute("height", (cellH + overlapY).toFixed(5));
        rect.setAttribute("fill", "#fff");
        frag.appendChild(rect);

        // Spatial clustered dissolve threshold (0.02..0.96)
        const cluster = hash(Math.floor(c / 2), Math.floor(r / 2), 17) * 0.42;
        const fine = hash(c, r, 43) * 0.42;
        const diagBias = (nx * 0.08 + (1 - ny) * 0.08);
        const threshold = Math.min(0.96, Math.max(0.02, cluster + fine + diagBias));
        const sparkPick = hash(c, r, 97);

        tiles.push({
          rect,
          c,
          r,
          threshold,
          sparkPick,
          hidden: false
        });
      }
    }
    maskEl.appendChild(frag);
  }

  buildGrid();
  const onResize = () => buildGrid();
  window.addEventListener("resize", onResize, { passive: true });

  function clearSparks() {
    if (!ctx || !canvas || !sparksActive) return;
    sparksActive = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.classList.remove("is-active");
  }

  function resetAllVisible() {
    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i].hidden) {
        tiles[i].hidden = false;
        tiles[i].rect.setAttribute("fill", "#fff");
      }
    }
  }

  function render(progress) {
    const t = Math.max(0, Math.min(1, progress));

    if (t <= 0.004) {
      resetAllVisible();
      if (isMasked) {
        isMasked = false;
        targetEl.classList.remove("is-pixel-masked");
      }
      targetEl.classList.remove("is-dissolved");
      clearSparks();
      return;
    }

    if (t >= 0.996) {
      if (isMasked) {
        isMasked = false;
        targetEl.classList.remove("is-pixel-masked");
      }
      targetEl.classList.add("is-dissolved");
      clearSparks();
      return;
    }

    targetEl.classList.remove("is-dissolved");
    if (!isMasked) {
      isMasked = true;
      targetEl.classList.add("is-pixel-masked");
    }

    const sweep = t * 1.14;
    const band = 0.14;

    if (ctx && canvas) {
      if (!sparksActive) {
        sparksActive = true;
        canvas.classList.add("is-active");
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    const colors = getActiveSparkColors();

    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      const shouldHide = tile.threshold < sweep - band * 0.35;

      // Only mutate SVG DOM attribute when tile crosses threshold (keeps 60fps!)
      if (shouldHide !== tile.hidden) {
        tile.hidden = shouldHide;
        tile.rect.setAttribute("fill", shouldHide ? "#000" : "#fff");
      }

      if (ctx) {
        const dist = Math.abs(tile.threshold - sweep);
        if (dist < band && tile.sparkPick > 0.36) {
          const x = tile.c * tileW;
          const y = tile.r * tileH;
          if (tile.sparkPick > 0.84) {
            ctx.fillStyle = colors[0]; // Crisp White (#FFFFFF)
          } else if (tile.sparkPick > 0.64) {
            ctx.fillStyle = colors[1]; // Brand Orange (#FD5800)
          } else if (tile.sparkPick > 0.50) {
            ctx.fillStyle = colors[2]; // Bright Orange (#FF7126)
          } else {
            ctx.fillStyle = colors[3]; // Deep HUD Purple (#190221)
          }
          const inset = tile.sparkPick > 0.84 ? 3 : 1;
          ctx.fillRect(x + inset, y + inset, Math.max(4, tileW - inset * 2), Math.max(4, tileH - inset * 2));
        }
      }
    }
  }

  function clear() {
    resetAllVisible();
    isMasked = false;
    targetEl.classList.remove("is-pixel-masked", "is-dissolved");
    clearSparks();
  }

  function destroy() {
    clear();
    window.removeEventListener("resize", onResize);
    if (maskEl) maskEl.remove();
  }

  return { render, clear, destroy };
}

/**
 * Element-scoped pixel dissolve / assemble controller (ONLY the element itself — NOT the whole screen!)
 * Uses lightweight SVG objectBoundingBox mask + scoped spark canvas inside the element.
 */
export function createElementPixelMask(element, { mode = "dissolve", tileSize = PIXEL_CONFIG.elementTileSize, seed = 31 } = {}) {
  const defs = getDefsContainer();
  if (!element || !defs) {
    return { render() {}, reset() {}, destroy() {} };
  }

  maskCounter += 1;
  const maskId = `elPixelMask_${maskCounter}`;
  const maskEl = document.createElementNS(SVG_NS, "mask");
  maskEl.id = maskId;
  maskEl.setAttribute("maskUnits", "objectBoundingBox");
  maskEl.setAttribute("maskContentUnits", "objectBoundingBox");
  defs.appendChild(maskEl);

  element.classList.add("el-pixel-target");
  const sparkCanvas = document.createElement("canvas");
  sparkCanvas.className = "el-pixel-sparks";
  sparkCanvas.setAttribute("aria-hidden", "true");
  element.appendChild(sparkCanvas);
  const ctx = sparkCanvas.getContext("2d", { alpha: true });

  let cols = 10;
  let rows = 8;
  let tiles = [];
  let maskApplied = false;
  let sparksOn = false;

  function build() {
    const w = Math.max(80, Math.round(element.clientWidth || 240));
    const h = Math.max(36, Math.round(element.clientHeight || 120));
    cols = Math.max(4, Math.min(20, Math.round(w / tileSize)));
    rows = Math.max(2, Math.min(16, Math.round(h / tileSize)));
    sparkCanvas.width = w + 8;
    sparkCanvas.height = h + 8;

    maskEl.textContent = "";
    tiles = [];

    const cellW = 1 / cols;
    const cellH = 1 / rows;
    const initFill = mode === "dissolve" ? "#fff" : "#000";
    const frag = document.createDocumentFragment();

    for (let r = 0; r < rows; r++) {
      const ny = r / Math.max(1, rows - 1);
      for (let c = 0; c < cols; c++) {
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("x", (c * cellW).toFixed(4));
        rect.setAttribute("y", (r * cellH).toFixed(4));
        rect.setAttribute("width", (cellW * 1.06).toFixed(4));
        rect.setAttribute("height", (cellH * 1.06).toFixed(4));
        rect.setAttribute("fill", initFill);
        frag.appendChild(rect);

        const th = Math.min(
          0.95,
          Math.max(0.03, hash(c, r, seed) * 0.72 + (mode === "dissolve" ? (1 - ny) : ny) * 0.24)
        );
        tiles.push({
          rect,
          c,
          r,
          threshold: th,
          sparkPick: hash(c, r, seed + 53),
          visible: mode === "dissolve"
        });
      }
    }
    maskEl.appendChild(frag);
  }

  build();

  function applyMask(on) {
    if (on === maskApplied) return;
    maskApplied = on;
    if (on) {
      element.style.mask = `url(#${maskId})`;
      element.style.webkitMask = `url(#${maskId})`;
    } else {
      element.style.mask = "";
      element.style.webkitMask = "";
    }
  }

  function clearSparks() {
    if (!ctx || !sparksOn) return;
    sparksOn = false;
    ctx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
    sparkCanvas.classList.remove("is-active");
  }

  function render(progress) {
    const t = Math.max(0, Math.min(1, progress));
    const fullySolid = mode === "dissolve" ? t <= 0.005 : t >= 0.995;
    const fullyGone = mode === "dissolve" ? t >= 0.995 : t <= 0.005;

    if (fullySolid) {
      applyMask(false);
      element.style.opacity = "";
      element.style.visibility = "";
      clearSparks();
      return;
    }

    if (fullyGone) {
      applyMask(false);
      element.style.opacity = "0";
      element.style.visibility = "hidden";
      clearSparks();
      return;
    }

    element.style.opacity = "1";
    element.style.visibility = "visible";
    applyMask(true);

    const sweep = t * 1.15;
    const band = 0.18;
    const tw = sparkCanvas.width / cols;
    const thPx = sparkCanvas.height / rows;
    const colors = getActiveSparkColors();

    if (ctx) {
      if (!sparksOn) {
        sparksOn = true;
        sparkCanvas.classList.add("is-active");
      }
      ctx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
    }

    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      const shouldBeVisible =
        mode === "dissolve"
          ? tile.threshold >= sweep - band * 0.35
          : tile.threshold <= sweep - band * 0.25;

      if (shouldBeVisible !== tile.visible) {
        tile.visible = shouldBeVisible;
        tile.rect.setAttribute("fill", shouldBeVisible ? "#fff" : "#000");
      }

      if (ctx) {
        const dist = Math.abs(tile.threshold - sweep);
        if (dist < band && tile.sparkPick > 0.34) {
          if (tile.sparkPick > 0.82) ctx.fillStyle = colors[0];      // White
          else if (tile.sparkPick > 0.58) ctx.fillStyle = colors[1]; // Orange
          else if (tile.sparkPick > 0.44) ctx.fillStyle = colors[2]; // Light orange
          else ctx.fillStyle = colors[3];                            // Deep purple
          ctx.fillRect(tile.c * tw + 1, tile.r * thPx + 1, Math.max(3, tw - 2), Math.max(3, thPx - 2));
        }
      }
    }
  }

  function reset() {
    applyMask(false);
    element.style.opacity = "";
    element.style.visibility = "";
    clearSparks();
  }

  function destroy() {
    reset();
    sparkCanvas.remove();
    maskEl.remove();
  }

  return { render, reset, destroy };
}

/**
 * Cyber-glyph scramble decode effect for HUD titles (Herramientas)
 * Cycles retro symbols then locks real characters left-to-right at 60fps.
 */
const SCRAMBLE_GLYPHS = "!@#$%/\\<>[]{}01XY*+=-";

export function scrambleText(el, durationMs = 480) {
  if (!el) return;
  const original = el.dataset.scrambleText || el.textContent;
  el.dataset.scrambleText = original;
  el.setAttribute("aria-label", original);

  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    el.textContent = original;
    return;
  }

  const chars = Array.from(original);
  const start = performance.now();

  function frame(now) {
    const p = Math.min(1, (now - start) / durationMs);
    const lockedCount = Math.floor(p * chars.length);
    let out = "";
    for (let i = 0; i < chars.length; i++) {
      if (chars[i] === " " || i < lockedCount) {
        out += chars[i];
      } else {
        const gIdx = Math.floor((now / 36 + i * 7) % SCRAMBLE_GLYPHS.length);
        out += SCRAMBLE_GLYPHS[gIdx];
      }
    }
    el.textContent = out;
    if (p < 1) {
      requestAnimationFrame(frame);
    } else {
      el.textContent = original;
    }
  }

  requestAnimationFrame(frame);
}
