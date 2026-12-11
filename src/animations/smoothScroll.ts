
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenis: Lenis | null = null;

export function initializeSmoothScroll() {
  if (lenis) return lenis;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) return null;

  lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    autoRaf: true,
    anchors: {
      offset: -100,
    },
  });

  return lenis;
}

export function getSmoothScroll() {
  return lenis;
}

export function destroySmoothScroll() {
  lenis?.destroy();
  lenis = null;
}
