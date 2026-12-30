/* ==========================================================================
   SHARED HUD FOLDER SVG GEOMETRY ENGINE (v5.21)
   Single source of truth for pixel-exact continuous SVG folder outlines &
   4 glowing L-corner accents across Home (`js/home.js`) and Case Studies (`js/case-study.js`).
   ========================================================================== */

export function drawHudFolderGeometry(box, svg, hasBottomNotch, { leg = 26 } = {}) {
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

export function createFolderSVGAnimator(syncFn) {
  let morphRaf = 0;
  return function animateDuringTransition(durationMs = 860) {
    if (morphRaf) cancelAnimationFrame(morphRaf);
    const start = performance.now();
    const tick = (now) => {
      syncFn();
      if (now - start < durationMs) {
        morphRaf = requestAnimationFrame(tick);
      } else {
        morphRaf = 0;
      }
    };
    morphRaf = requestAnimationFrame(tick);
  };
}
