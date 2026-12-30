/* ==========================================================================
   V3 FREE-FLOATING DRAGGABLE WINDOWS (v4.3 — Zero outer box, zero reset btn)
   Pointer Events (60fps translate3d) + Keyboard Arrows + Flash HUD
   References: micro-interactions/window-use-1..3.png
   ========================================================================== */

export function prefersReduced() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function triggerFlash(el) {
  if (!el || prefersReduced()) return;
  el.classList.remove("is-flashing");
  void el.offsetWidth; // restart single-shot pulse cleanly
  el.classList.add("is-flashing");
}

export function initDraggableWindows(canvasId = "windowsCanvas") {
  const canvas = document.getElementById(canvasId);
  const live = document.getElementById("workspaceLive");
  if (!canvas) return;

  const windows = Array.from(canvas.querySelectorAll(".hud-window"));
  const offsets = new Map();
  let topZ = 10;

  const isDesktop = () => window.innerWidth >= 960;

  function announce(msg) {
    if (live) live.textContent = msg;
  }

  function applyOffset(win, x, y) {
    offsets.set(win.dataset.window, { x, y });
    win.style.setProperty("--drag-x", `${x}px`);
    win.style.setProperty("--drag-y", `${y}px`);
  }

  function clampOffset(win, targetX, targetY) {
    const cRect = canvas.getBoundingClientRect();
    const wRect = win.getBoundingClientRect();
    const current = offsets.get(win.dataset.window) || { x: 0, y: 0 };
    const baseLeft = wRect.left - cRect.left - current.x;
    const baseTop = wRect.top - cRect.top - current.y;
    const padX = 28;
    const padY = 24;
    const maxX = Math.max(0, cRect.width - wRect.width - baseLeft + padX);
    const minX = -baseLeft - padX;
    const maxY = Math.max(0, cRect.height - wRect.height - baseTop + padY);
    const minY = -baseTop - 16;
    return {
      x: Math.min(Math.max(targetX, minX), maxX),
      y: Math.min(Math.max(targetY, minY), maxY)
    };
  }

  function focusWindow(win, flash = true) {
    if (!win) return;
    topZ += 1;
    win.style.zIndex = String(topZ);
    windows.forEach((w) => w.classList.toggle("is-focused", w === win));
    if (flash) triggerFlash(win);
  }

  if (windows[0]) focusWindow(windows[0], false);

  windows.forEach((win) => {
    const bar = win.querySelector(".window-bar");
    offsets.set(win.dataset.window, { x: 0, y: 0 });

    win.addEventListener("pointerdown", () => focusWindow(win, true));

    if (!bar) return;

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origin = { x: 0, y: 0 };

    bar.addEventListener("pointerdown", (e) => {
      if (!isDesktop()) return;
      dragging = true;
      focusWindow(win, true);
      win.style.setProperty("--tilt-rx", "0deg");
      win.style.setProperty("--tilt-ry", "0deg");
      startX = e.clientX;
      startY = e.clientY;
      origin = { ...(offsets.get(win.dataset.window) || { x: 0, y: 0 }) };
      win.classList.add("is-dragging");
      bar.setPointerCapture(e.pointerId);
    });

    bar.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const next = clampOffset(win, origin.x + dx, origin.y + dy);
      applyOffset(win, next.x, next.y);
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      win.classList.remove("is-dragging");
    };

    bar.addEventListener("pointerup", endDrag);
    bar.addEventListener("pointercancel", endDrag);
    bar.addEventListener("lostpointercapture", endDrag);
    window.addEventListener("blur", endDrag);

    bar.addEventListener("keydown", (e) => {
      if (!isDesktop()) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          focusWindow(win, true);
        }
        return;
      }
      const step = e.shiftKey ? 32 : 16;
      const cur = offsets.get(win.dataset.window) || { x: 0, y: 0 };
      let nx = cur.x;
      let ny = cur.y;
      if (e.key === "ArrowLeft") nx -= step;
      else if (e.key === "ArrowRight") nx += step;
      else if (e.key === "ArrowUp") ny -= step;
      else if (e.key === "ArrowDown") ny += step;
      else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        focusWindow(win, true);
        return;
      } else {
        return;
      }
      e.preventDefault();
      focusWindow(win, false);
      const clamped = clampOffset(win, nx, ny);
      applyOffset(win, clamped.x, clamped.y);
      const isEn = document.documentElement.lang === "en";
      announce(isEn ? `Window ${win.dataset.window} moved.` : `Ventana ${win.dataset.window} movida.`);
    });
  });

  window.addEventListener("resize", () => {
    if (!isDesktop()) {
      windows.forEach((w) => {
        w.style.removeProperty("--drag-x");
        w.style.removeProperty("--drag-y");
        w.style.removeProperty("--tilt-rx");
        w.style.removeProperty("--tilt-ry");
      });
    } else {
      windows.forEach((w) => {
        const cur = offsets.get(w.dataset.window) || { x: 0, y: 0 };
        const clamped = clampOffset(w, cur.x, cur.y);
        applyOffset(w, clamped.x, clamped.y);
      });
    }
  });
}
