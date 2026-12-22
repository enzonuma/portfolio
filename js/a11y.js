/* ==========================================================================
   V3 ACCESSIBILITY & SYSTEM HUD DOCK CONTROLLER (v4.6)
   - Soft 95% B&W High-Contrast Theme (#0D0D0D charcoal + #F4F1EA warm cream)
   - Persistent ES / EN language selector synced across dock & mobile drawer
   - Mobile collapsible SYS popover + keyboard Escape dismissal
   ========================================================================== */

import { applyLanguage } from "./i18n.js";

const CONTRAST_KEY = "portfolio_contrast";

export function isHighContrast() {
  return document.documentElement.dataset.theme === "high-contrast";
}

export function applyContrast(enabled, { notify = true } = {}) {
  if (enabled) {
    document.documentElement.dataset.theme = "high-contrast";
  } else {
    delete document.documentElement.dataset.theme;
  }

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute("content", enabled ? "#0D0D0D" : "#6B0686");
  }

  try {
    localStorage.setItem(CONTRAST_KEY, enabled ? "high" : "default");
  } catch {
    // Ignore storage restriction
  }

  document.querySelectorAll("[data-contrast-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(enabled));
  });

  if (notify) {
    window.dispatchEvent(new CustomEvent("portfolio:themechange", { detail: { highContrast: enabled } }));
  }
}

export function initAccessibilityDock({ onLanguageChange } = {}) {
  // Restore saved contrast immediately
  let savedHigh = false;
  try {
    savedHigh = localStorage.getItem(CONTRAST_KEY) === "high";
  } catch {
    savedHigh = false;
  }
  applyContrast(savedHigh, { notify: false });

  // Wire all high-contrast toggle buttons (dock + mobile drawer)
  document.querySelectorAll("[data-contrast-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyContrast(!isHighContrast(), { notify: true });
    });
  });

  // Wire all language buttons (dock + mobile drawer)
  const langHandler = typeof onLanguageChange === "function" ? onLanguageChange : applyLanguage;
  document.querySelectorAll("[data-lang-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.langSet;
      if (target) langHandler(target, { notify: true });
    });
  });

  // Mobile FAB collapsible popover toggle
  const fab = document.getElementById("sysDockFab");
  const panel = document.getElementById("sysDockPanel");
  if (fab && panel) {
    const setOpen = (open) => {
      panel.dataset.collapsed = String(!open);
      fab.setAttribute("aria-expanded", String(open));
    };

    fab.addEventListener("click", () => {
      const currentlyCollapsed = panel.dataset.collapsed !== "false";
      setOpen(currentlyCollapsed);
    });

    document.addEventListener("click", (e) => {
      if (panel.dataset.collapsed === "false" && !e.target.closest("#sysDock")) {
        setOpen(false);
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.dataset.collapsed === "false") {
        setOpen(false);
        fab.focus();
      }
    });
  }
}
