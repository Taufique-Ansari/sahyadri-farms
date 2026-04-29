import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Reusable fade-up entrance
export function fadeUp(
  targets: string | Element | Element[],
  options?: {
    duration?: number;
    delay?: number;
    stagger?: number;
    y?: number;
    trigger?: string | Element;
  }
) {
  const {
    duration = 0.9,
    delay = 0,
    stagger = 0.12,
    y = 40,
    trigger,
  } = options ?? {};

  return gsap.fromTo(
    targets,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      stagger,
      ease: "power3.out",
      scrollTrigger: trigger
        ? {
            trigger,
            start: "top 80%",
            once: true,
          }
        : undefined,
    }
  );
}

// Reusable fade-in (no Y movement)
export function fadeIn(
  targets: string | Element | Element[],
  trigger?: string | Element
) {
  return gsap.fromTo(
    targets,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: trigger
        ? {
            trigger,
            start: "top 85%",
            once: true,
          }
        : undefined,
    }
  );
}
