/* ==========================================================================
   V3 PIXEL MASK & CYBER-SCRAMBLE ENGINE (v5.5 — Option P3: Phosphor Bloom +
   Sub-Pixel Glitch at 60fps via Pre-Rendered Offscreen Additive Glow Sprites)
   - True transparent SVG pixel masking (reveals underlying content in place!)
   - Element-scoped pixel dissolve/assemble (Cards -> Experiencia, Stack, Bonus)
   - Option P3: Phosphor light halo + 2x2 sub-pixel shatter + glitch light streaks
   - Full Soft 95% B&W High Contrast monochrome glow support
   - Cyber-glyph text scramble for Header wordmark & Herramientas headers
   ========================================================================== */

/**
 * ============================================================================
 * CONFIGURACIÓN DE PÍXELES, LUCES Y GLITCH (ajusta aquí para probar en local!)
 * ============================================================================
 * - glowIntensity: controla el brillo de los halos de luz (0.0 = sin luz,
 *   0.50 = mitad de la intensidad del laboratorio, 1.0 = intensidad completa).
 * - subPixelOpacity: intensidad de los sub-píxeles cuadrados fragmentados.
 * - glitchStreakOpacity: intensidad de las líneas horizontales de señal/glitch.
 */
export const PIXEL_CONFIG = {
  viewportTileSize: 48,      // Tamaño (px) de cuadrados en transición Proyectos -> Persona
  elementTileSize: 28,       // Tamaño (px) de cuadrados en Cards, Experiencia y Bonus
  chipTileSize: 16,          // Tamaño (px) de cuadrados en chips de Herramientas

  glowIntensity: 0.50,       // <-- CAMBIA AQUÍ LA INTENSIDAD DE LAS LUCES (ej: 0.30 | 0.50 | 0.85 | 1.0)
  subPixelOpacity: 0.82,     // Visibilidad de los sub-píxeles cuadrados (0.0 a 1.0)
  glitchStreakOpacity: 0.70, // Visibilidad de las rayas horizontales de glitch (0.0 a 1.0)

  sparkColors: [
    "#FFFFFF", // 0: Blanco destello núcleo
    "#FD5800", // 1: Naranja marca
    "#FF7933", // 2: Naranja luminoso
    "#FFD8C2"  // 3: Crema cálido HUD
  ]
};

const HIGH_CONTRAST_SPARKS = ["#F4F1EA", "#D6D1C6", "#A9A49A", "#FFFFFF"];

function isHighContrast() {
  return document.documentElement.dataset.theme === "high-contrast";
}

function getActiveSparkColors() {
  return isHighContrast() ? HIGH_CONTRAST_SPARKS : PIXEL_CONFIG.sparkColors;
}

/* Pre-rendered additive radial glow sprites — zero ctx.shadowBlur = locked 60fps! */
function makeGlowSprite(innerColor, midColor, outerRgba, size = 64) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d");
  if (!g) return c;
  const half = size / 2;
  const grad = g.createRadialGradient(half, half, 2, half, half, half);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.32, midColor);
  grad.addColorStop(1, outerRgba);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

let cachedSprites = null;
function getGlowSprites() {
  if (!cachedSprites) {
    cachedSprites = {
      brand: {
        white: makeGlowSprite("rgba(255, 255, 255, 0.95)", "rgba(255, 216, 194, 0.48)", "rgba(255, 216, 194, 0)"),
        orange: makeGlowSprite("rgba(255, 236, 214, 0.90)", "rgba(253, 88, 0, 0.58)", "rgba(253, 88, 0, 0)"),
        magenta: makeGlowSprite("rgba(255, 210, 255, 0.78)", "rgba(218, 66, 255, 0.40)", "rgba(107, 6, 134, 0)")
      },
      hc: {
        white: makeGlowSprite("rgba(244, 241, 234, 0.92)", "rgba(244, 241, 234, 0.42)", "rgba(244, 241, 234, 0)"),
        orange: makeGlowSprite("rgba(244, 241, 234, 0.80)", "rgba(214, 209, 198, 0.36)", "rgba(214, 209, 198, 0)"),
        magenta: makeGlowSprite("rgba(214, 209, 198, 0.70)", "rgba(170, 165, 155, 0.28)", "rgba(170, 165, 155, 0)")
      }
    };
  }
  return isHighContrast() ? cachedSprites.hc : cachedSprites.brand;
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
 * Shared Option P3 Renderer (Phosphor Bloom + Sub-Pixel Shatter + Glitch Streak)
 */
function drawOptionP3Tile(ctx, x, y, tw, th, intensity, tile, colors, sprites, jitterFrame, compact = false) {
  const cx = x + tw * 0.5;
  const cy = y + th * 0.5;
  const glowScale = Math.max(0, Math.min(1.5, PIXEL_CONFIG.glowIntensity));
  const subAlpha = Math.max(0, Math.min(1, PIXEL_CONFIG.subPixelOpacity));
  const streakAlpha = Math.max(0, Math.min(1, PIXEL_CONFIG.glitchStreakOpacity));

  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  // 1. Soft Phosphor Light Bloom (exact 50% of lab intensity by default via glowIntensity: 0.50)
  if (glowScale > 0.01) {
    const pulse = 0.84 + 0.16 * Math.sin(jitterFrame * 0.65 + tile.c * 2.4 + tile.r * 1.7);
    const baseHaloAlpha = compact ? 0.62 : 0.78;
    ctx.globalAlpha = Math.min(1, intensity * pulse * baseHaloAlpha * glowScale);
    const spr = tile.sparkPick > 0.80 ? sprites.white : (tile.sparkPick > 0.48 ? sprites.orange : sprites.magenta);
    const hs = Math.max(tw, th) * (compact ? 1.45 : 1.65 + intensity * 0.55);
    ctx.drawImage(spr, cx - hs / 2, cy - hs / 2, hs, hs);
  }

  // 2. Fragmented Luminous Sub-Pixels (2x2 shatter inside tile)
  const subW = Math.max(3, tw * 0.46);
  const subH = Math.max(3, th * 0.46);
  const shiftRange = compact ? 3.5 : 6.5;
  const shift = (hash(tile.c + jitterFrame, tile.r, 61) - 0.5) * shiftRange * intensity;

  ctx.globalAlpha = intensity * subAlpha;
  ctx.fillStyle = tile.sparkPick > 0.80 ? colors[0] : colors[1];
  ctx.fillRect(x + shift, y + 1, subW, subH);

  if (tile.glitchSeed > 0.38) {
    ctx.fillStyle = tile.sparkPick > 0.60 ? colors[3] : colors[2];
    ctx.fillRect(x + subW - shift * 0.8, y + subH + 1, Math.max(2.5, subW * 0.82), Math.max(2.5, subH * 0.82));
  }

  // 3. Crisp Horizontal Glitch Light-Needle
  if (tile.glitchSeed > (compact ? 0.76 : 0.70) && streakAlpha > 0.01) {
    ctx.globalAlpha = intensity * streakAlpha;
    ctx.fillStyle = colors[0];
    const extra = compact ? 5 : 14;
    const streakH = compact ? 1.5 : 2;
    ctx.fillRect(x - extra * 0.5 + shift * 1.8, cy - streakH * 0.5, tw + extra, streakH);
  }

  ctx.restore();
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

        const cluster = hash(Math.floor(c / 2), Math.floor(r / 2), 17) * 0.42;
        const fine = hash(c, r, 43) * 0.42;
        const diagBias = (nx * 0.08 + (1 - ny) * 0.08);
        const threshold = Math.min(0.96, Math.max(0.02, cluster + fine + diagBias));

        tiles.push({
          rect,
          c,
          r,
          threshold,
          sparkPick: hash(c, r, 97),
          glitchSeed: hash(c, r, 151),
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

    const sweep = t * 1.15;
    const band = 0.16;

    if (ctx && canvas) {
      if (!sparksActive) {
        sparksActive = true;
        canvas.classList.add("is-active");
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    const colors = getActiveSparkColors();
    const sprites = getGlowSprites();
    const jitterFrame = Math.floor(t * 28 + performance.now() / 110);

    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      const shouldHide = tile.threshold < sweep - band * 0.35;

      if (shouldHide !== tile.hidden) {
        tile.hidden = shouldHide;
        tile.rect.setAttribute("fill", shouldHide ? "#000" : "#fff");
      }

      if (ctx) {
        const dist = Math.abs(tile.threshold - sweep);
        if (dist < band && tile.sparkPick > 0.30) {
          const intensity = 1 - dist / band;
          drawOptionP3Tile(ctx, tile.c * tileW, tile.r * tileH, tileW, tileH, intensity, tile, colors, sprites, jitterFrame, false);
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
 * Uses lightweight SVG objectBoundingBox mask + Option P3 phosphor glow & sub-pixel glitch canvas.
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
  const isCompact = tileSize <= 20;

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
          glitchSeed: hash(c, r, seed + 109),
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
    const sprites = getGlowSprites();
    const jitterFrame = Math.floor(t * 24 + performance.now() / 110);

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
        if (dist < band && tile.sparkPick > 0.32) {
          const intensity = 1 - dist / band;
          drawOptionP3Tile(ctx, tile.c * tw, tile.r * thPx, tw, thPx, intensity, tile, colors, sprites, jitterFrame, isCompact);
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
 * Cyber-glyph scramble decode effect for HUD titles (Header wordmark & Herramientas)
 * Cycles retro symbols then locks real characters left-to-right at 60fps.
 */
const SCRAMBLE_GLYPHS = "!@#$%/\\<>[]{}01XY*+=-";

export function scrambleText(el, durationMs = 480) {
  if (!el) return;
  if (el._scrambleRaf) {
    cancelAnimationFrame(el._scrambleRaf);
    el._scrambleRaf = 0;
  }

  const original = el.dataset.scrambleText || el.textContent;
  el.dataset.scrambleText = original;
  el.setAttribute("aria-label", original);

  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) {
    el.textContent = original;
    return;
  }

  const start = performance.now();

  function frame(now) {
    const target = el.dataset.scrambleText || original;
    const chars = Array.from(target);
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
      el._scrambleRaf = requestAnimationFrame(frame);
    } else {
      el.textContent = target;
      el._scrambleRaf = 0;
    }
  }

  el._scrambleRaf = requestAnimationFrame(frame);
}
