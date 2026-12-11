
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initializeScrollAnimations() {

  const media = gsap.matchMedia();

  media.add(
    "(prefers-reduced-motion: no-preference)",
    () => {

      const elements =
        gsap.utils.toArray<HTMLElement>(
          "[data-about-reveal], [data-scroll-reveal]"
        );

      elements.forEach((element) => {

        gsap.fromTo(
          element,
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",

            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              toggleActions:
                "play none none none",
              once: true,
            },

            clearProps: "opacity,transform",
          }
        );

      });

    }
  );

  return () => media.revert();

}
