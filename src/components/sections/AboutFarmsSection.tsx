"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  {
    icon: "🌿",
    value: "25,000+",
    label: "Acres Under Cultivation",
    desc: "Spread across Maharashtra",
  },
  {
    icon: "🌍",
    value: "50+",
    label: "Countries Exported",
    desc: "Bringing Indian produce worldwide",
  },
  {
    icon: "📦",
    value: "1,50,000+",
    label: "MT Annual Production",
    desc: "Consistent quality through every season",
  },
];

export function AboutFarmsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".afs-left",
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
        ".afs-stat",
        { opacity: 0, y: 30, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.4)",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".afs-stats",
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
      className="py-16 md:py-24 bg-white px-4 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Label */}
        <p className="text-xs font-semibold text-[#3D6B2E] tracking-widest uppercase mb-6">
          About Sahyadri Farms
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* ── LEFT: Heading + Trust ── */}
          <div className="afs-left" style={{ opacity: 0 }}>
            <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-[40px] leading-[1.15] mb-5">
              Empowering Farmers.
              <br />
              Delivering Excellence.
            </h2>
            <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8] mb-8 max-w-md">
              We work hand-in-hand with 10,000+ farmers across Maharashtra to
              cultivate, pack and export the finest grapes, pomegranates, citrus
              &amp; more.
            </p>

            {/* Avatars + trust */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[
                  "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c9321900d229963842c0_18%2C000%2B%20Registered%20farmers.webp",
                  "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c94fdbc6a7f8947876fe_252%2B%20Villages%20covered.webp",
                  "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c9156a14a539808460e5_42%2BCountries%20served.webp",
                ].map((src, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-sm"
                  >
                    <img
                      src={src}
                      alt={`Farmer ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-lg font-serif text-[#111111] font-medium leading-none">
                  10,000+
                </p>
                <p className="text-xs text-[#999999]">Partner Farmers</p>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Stat cards ── */}
          <div className="afs-stats grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="afs-stat bg-[#F5F5F5] rounded-[20px] p-5 border border-[#E5E5E5] hover:shadow-md hover:border-transparent transition-all duration-300"
                style={{ opacity: 0 }}
              >
                <p className="text-2xl mb-3">{stat.icon}</p>
                <p className="text-2xl md:text-3xl font-serif text-[#111111] leading-none mb-1">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-[#3D6B2E] uppercase tracking-wide mb-2">
                  {stat.label}
                </p>
                <p className="text-xs text-[#999999]">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
