"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const statsRow = [
  {
    label: "Acres Farmed",
    value: "30K+",
    desc: "Supporting efficient farming at scale",
  },
  {
    label: "Countries served",
    value: "42+",
    desc: "Growing more with smarter farming",
  },
  {
    label: "Years in the industry",
    value: "12+ Years",
    desc: "Proven results farmers trust",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column entrance
      gsap.fromTo(
        ".about-left",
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

      // Right column — staggered fade up
      gsap.fromTo(
        ".about-right-item",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Stats — counter reveal with scale
      gsap.fromTo(
        ".stat-item",
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "back.out(1.4)",
          stagger: 0.3,
          scrollTrigger: {
            trigger: ".stats-row",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-16 md:py-24 bg-[#F5F5F5] px-4 md:px-10"
    >
      {/* White card container matching the reference */}
      <div className="max-w-[1280px] mx-auto bg-white rounded-[28px] p-8 md:p-12 lg:p-16">
        <div className="grid grid-cols-1 md:grid-cols-[30%_70%] gap-10 md:gap-12 items-start">
          {/* ── LEFT COLUMN ── */}
          <div className="about-left h-full" style={{ opacity: 0 }}>
            {/* Avatar thumbnails */}
            <div className="flex items-center gap-[-8px] mb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                <img
                  src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c9321900d229963842c0_18%2C000%2B%20Registered%20farmers.webp"
                  alt="Farmer 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm -ml-3">
                <img
                  src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c94fdbc6a7f8947876fe_252%2B%20Villages%20covered.webp"
                  alt="Farmer 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm -ml-3">
                <img
                  src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c9156a14a539808460e5_42%2BCountries%20served.webp"
                  alt="Farmer 3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Trust statement */}
            <p className="text-xs text-[#999999] font-medium mb-1">
              Trusted by over
            </p>
            <div className="flex items-baseline gap-2 mb-6 md:mb-10">
              <span className="text-[32px] md:text-[42px] font-serif text-[#111111] leading-none font-normal">
                18,000+
              </span>
              <span className="text-sm text-[#999999] font-normal">
                Registered farmers
              </span>
            </div>

            {/* Two rounded images */}
            <div className="flex gap-3 md:mt-[60%] flex-wrap">
              <div className="w-[140px] h-[140px] rounded-[20px] overflow-hidden">
                <img
                  src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c9321900d229963842c0_18%2C000%2B%20Registered%20farmers.webp"
                  alt="Farmer hands"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-[140px] h-[140px] rounded-[20px] overflow-hidden">
                <img
                  src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c94fdbc6a7f8947876fe_252%2B%20Villages%20covered.webp"
                  alt="Farmer produce"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Bottom caption */}
            <p className="text-xs text-[#999999] font-normal leading-relaxed mt-4 max-w-[300px]">
              Smart, data-driven agricultural solutions helping farmers improve
              yields while using fewer resources.
            </p>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div>
            {/* Main heading — matching the reference exactly */}
            <h2
              className="about-right-item font-serif text-[#111111] text-[26px] sm:text-[32px] md:text-[38px] lg:text-[44px] leading-[1.2] max-w-2xl mb-6"
              style={{ opacity: 0 }}
            >
              We are committed to empowering farmers through{" "}
              <span className="inline-flex items-center gap-1.5 bg-[#3D6B2E] text-white text-xs font-sans font-medium px-3 py-1 rounded-full align-middle mx-0.5 relative top-[-2px]">
                🌿 smart sustainable
              </span>{" "}
              <span className="text-[#999999]">
                agricultural solutions that improve productivity and protect the
                land.
              </span>
            </h2>

            {/* Body paragraph */}
            <p
              className="about-right-item text-[#777777] text-sm leading-relaxed max-w-xl mb-10"
              style={{ opacity: 0 }}
            >
              We empower farmers with smart data-driven agricultural solutions
              that improve crop performance, reduce resource waste, and promote
              sustainable farming practices for long-term success.
            </p>

            {/* Stats row — 3 cards with dot indicators */}
            <div className="stats-row grid grid-cols-1 sm:grid-cols-3 gap-4">
              {statsRow.map((stat) => (
                <div
                  key={stat.label}
                  className="stat-item bg-[#F5F5F5] rounded-[20px] px-6 py-6 relative"
                  style={{ opacity: 0 }}
                >
                  {/* Dot indicator top-right */}
                  <div className="absolute top-5 right-5 w-2 h-2 rounded-full bg-[#D4D4D4]" />

                  {/* Label */}
                  <p className="text-sm font-semibold text-[#111111] mb-4">
                    {stat.label}
                  </p>

                  {/* Value */}
                  <p className="text-[40px] font-serif text-[#111111] leading-none mb-2">
                    {stat.value}
                  </p>

                  {/* Description */}
                  <p className="text-xs text-[#999999] font-normal">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
