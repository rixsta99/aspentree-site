import React, { useSyncExternalStore } from "react";

// Minimal pushState router. GitHub Pages serves build/panther/index.html and build/404.html
// (both copies of index.html, made by scripts/postbuild.js), so deep links survive a reload.
const listeners = new Set();

const subscribe = (cb) => {
  listeners.add(cb);
  window.addEventListener("popstate", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("popstate", cb);
  };
};

const normalise = (p) => (p.length > 1 ? p.replace(/\/+$/, "") : p) || "/";

export const usePath = () => useSyncExternalStore(subscribe, () => normalise(window.location.pathname));

export const navigate = (to) => {
  window.history.pushState({}, "", to);
  listeners.forEach((cb) => cb());
  // Scroll after React has rendered the new page.
  requestAnimationFrame(() => {
    const hash = to.split("#")[1];
    const target = hash ? document.getElementById(hash) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  });
};

export const Link = ({ to, onClick, children, ...props }) => (
  <a
    href={to}
    onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate(to);
    }}
    {...props}
  >
    {children}
  </a>
);
