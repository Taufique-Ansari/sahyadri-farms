"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const tags = ["Agri-Tech", "Smart Fields", "Eco-Farming"];
const cards = [
  {
    label: "Farmer Approach",
    img: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c9321900d229963842c0_18%2C000%2B%20Registered%20farmers.webp",
  },
  {
    label: "Smart Technology",
    img: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c94fdbc6a7f8947876fe_252%2B%20Villages%20covered.webp",
  },
  {
    label: "More Yield",
    img: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c93de6ae67a00c13f7c1_30%2C000%2BAcres%20of%20land.webp",
  },
];

export function SolutionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".sol-left",
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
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
        ".sol-right-item",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-white px-6 md:px-16">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-[45%_55%] gap-10 md:gap-12 items-center">
        {/* ── LEFT: Feature card ── */}
        <div className="sol-left" style={{ opacity: 0 }}>
          <div className="relative rounded-[28px] overflow-hidden bg-[#2D4E1F] aspect-[4/5]">
            {/* Background image */}
            <img
              src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c93de6ae67a00c13f7c1_30%2C000%2BAcres%20of%20land.webp"
              alt="Aerial farm view"
              className="absolute inset-0 w-full h-full object-cover opacity-70"
            />

            {/* Yellow top-right corner badge */}
            <div className="absolute top-4 right-4 w-8 h-8 bg-[#EAB308] rounded-full flex items-center justify-center">
              <span className="text-black text-xs font-bold">↗</span>
            </div>

            {/* Bottom content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
              <h3 className="font-serif text-white text-2xl mb-2">
                Sustainable Practices
              </h3>
              <p className="text-white/60 text-sm mb-4">
                Eco-friendly farming solutions that protect soil, water, and
                crops.
              </p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-white/80 border border-white/30 px-3 py-1 rounded-full backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Content + mini carousel ── */}
        <div className="space-y-6">
          <p
            className="sol-right-item text-xs font-semibold text-[#EAB308] tracking-widest uppercase"
            style={{ opacity: 0 }}
          >
            Why Choose Us
          </p>
          <h2
            className="sol-right-item font-serif text-[#111111] text-3xl md:text-4xl lg:text-5xl leading-[1.1]"
            style={{ opacity: 0 }}
          >
            Farming Made Easy.
          </h2>
          <p
            className="sol-right-item text-[#555555] text-base leading-relaxed max-w-md"
            style={{ opacity: 0 }}
          >
            We provide comprehensive innovative solutions tailored to address
            the unique challenges faced by modern farmers today.
          </p>

          {/* Carousel nav */}
          <div
            className="sol-right-item flex items-center gap-3"
            style={{ opacity: 0 }}
          >
            <button
              onClick={() => setActive((p) => Math.max(0, p - 1))}
              className="w-10 h-10 rounded-full border border-[#E5E5E5] flex items-center justify-center hover:bg-[#F5F5F5] transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() =>
                setActive((p) => Math.min(cards.length - 1, p + 1))
              }
              className="w-10 h-10 rounded-full bg-[#EAB308] hover:bg-[#CA9E00] flex items-center justify-center transition-colors"
            >
              <ChevronRight size={16} className="text-black" />
            </button>
          </div>

          {/* Mini cards row */}
          <div
            className="sol-right-item grid grid-cols-3 gap-3"
            style={{ opacity: 0 }}
          >
            {cards.map((card, i) => (
              <div
                key={card.label}
                className={`rounded-[20px] overflow-hidden cursor-pointer transition-all duration-300 ${
                  i === active ? "ring-2 ring-[#EAB308]" : ""
                }`}
                onClick={() => setActive(i)}
              >
                <div className="aspect-square bg-[#E8EFE4] relative">
                  <img
                    src={card.img}
                    alt={card.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                    <span className="text-white text-xs font-medium">
                      {card.label}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
