
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initializeCinematicAnimations() {
  const media = gsap.matchMedia();

  media.add(
    "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
    () => {
      const hero = document.querySelector<HTMLElement>("#home");

      // 01. Background parallax
      if (hero) {
        const layers = [
          { selector: ".background-grid", distance: 65 },
          { selector: ".ambient-glow", distance: 100 },
        ];

        layers.forEach(({ selector, distance }) => {
          const elements = hero.querySelectorAll(selector);

          if (!elements.length) return;

          gsap.to(elements, {
            y: distance,
            ease: "none",

            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          });
        });

        // 02. Cinematic hero exit
        const visual = hero.querySelector(".robot-canvas");

        if (visual) {
          gsap.to(visual, {
            y: -45,
            scale: 0.96,
            ease: "none",

            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 1.5,
            },
          });
        }
      }

      // 03. Staggered project card entrances
      const cards = gsap.utils.toArray<HTMLElement>(
        "#projects [data-project-card]"
      );

      if (cards.length) {
        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          interval: 0.12,
          batchMax: 3,

          onEnter: (batch) => {
            const visibleCards = batch.filter(
              (card) => !card.hasAttribute("hidden")
            );

            if (!visibleCards.length) return;

            gsap.fromTo(
              visibleCards,
              {
                opacity: 0,
                y: 24,
              },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.09,
                ease: "power2.out",
                clearProps: "opacity,transform",
              }
            );
          },
        });
      }

      // 04. Decorative section depth
      gsap.utils
        .toArray<HTMLElement>("[data-cinematic-depth]")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: -18 },
            {
              y: 18,
              ease: "none",

              scrollTrigger: {
                trigger: element,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            }
          );
        });
    }
  );

  return () => media.revert();
}
