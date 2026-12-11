
import gsap from "gsap";

export function initializeHeroAnimations() {
  const hero = document.querySelector("#home");

  if (!hero) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) return;

  const timeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
      duration: 0.8,
    },
  });

  timeline
    .from(
      ".system-status",
      {
        opacity: 0,
        y: 15,
      }
    )

    .from(
      ".greeting",
      {
        opacity: 0,
        y: 20,
      },
      "-=0.6"
    )

    .from(
      ".hero-name span",
      {
        opacity: 0,
        y: 35,
        stagger: 0.15,
      },
      "-=0.6"
    )

    .from(
      [
        ".hero-role",
        ".hero-description",
        ".hero-tagline",
      ],
      {
        opacity: 0,
        y: 20,
        stagger: 0.12,
      },
      "-=0.5"
    )

    .from(
      ".hero-actions",
      {
        opacity: 0,
        y: 20,
      },
      "-=0.5"
    )

    .from(
      ".social-links",
      {
        opacity: 0,
        y: 10,
      },
      "-=0.5"
    )

    .from(
      ".hero-visual",
      {
        opacity: 0,
        scale: 0.94,
        duration: 1.1,
      },
      0.3
    )

    .from(
      ".hero-stats .stat",
      {
        opacity: 0,
        y: 20,
        stagger: 0.12,
      },
      "-=0.4"
    )

    .from(
      ".scroll-indicator",
      {
        opacity: 0,
      },
      "-=0.3"
    );

  return timeline;
}
