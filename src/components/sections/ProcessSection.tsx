"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "1",
    title: "Cultivation",
    desc: "Carefully nurtured by our farmers with sustainable practices.",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop",
    color: "#3D6B2E",
  },
  {
    number: "2",
    title: "Processing",
    desc: "Sorted, cleaned and packed with hygiene and precision.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    color: "#EAB308",
  },
  {
    number: "3",
    title: "Export",
    desc: "Packed fresh and delivered to markets across the globe.",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600&h=400&fit=crop",
    color: "#3D6B2E",
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".process-step",
        { opacity: 0, y: 50, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".process-steps",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Connector line animation
      gsap.fromTo(
        ".process-connector",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".process-steps",
            start: "top 75%",
            once: true,
          },
        }
      );

      // Subtle parallax on images
      gsap.utils.toArray<HTMLElement>(".process-img").forEach((img) => {
        gsap.to(img, {
          y: -15,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest(".process-step"),
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-16 md:py-24 bg-[#F5F5F5] px-4 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto text-center">
        <p
          className="process-heading text-xs font-semibold text-[#3D6B2E] tracking-widest uppercase mb-3"
          style={{ opacity: 0 }}
        >
          Our Process
        </p>
        <h2
          className="process-heading font-serif text-[#111111] text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-14"
          style={{ opacity: 0 }}
        >
          From Farm to Table, With Care
        </h2>

        {/* Steps */}
        <div className="process-steps relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {/* Connector lines (desktop only) */}
          <div className="hidden md:block absolute top-[140px] left-[25%] right-[25%] h-[2px]">
            <div className="process-connector w-full h-full bg-[#3D6B2E]/20 origin-left" />
          </div>

          {steps.map((step) => (
            <div
              key={step.number}
              className="process-step relative"
              style={{ opacity: 0 }}
            >
              {/* Number badge */}
              <div
                className="relative mx-auto w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold mb-5 z-10"
                style={{ backgroundColor: step.color }}
              >
                {step.number}
              </div>

              {/* Image card */}
              <div className="bg-white rounded-[24px] overflow-hidden border border-[#E5E5E5] hover:shadow-lg hover:border-transparent transition-all duration-300 mx-auto max-w-[340px]">
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="process-img w-full h-[120%] object-cover"
                  />
                </div>
                <div className="p-5 text-left">
                  <h3 className="font-serif text-[#111111] text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#999999] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
