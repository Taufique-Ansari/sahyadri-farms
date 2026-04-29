"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Link2, ShieldCheck, Users, Sprout } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    icon: Link2,
    title: "Largest Integrated Value Chain",
    desc: "Our equity and compensation policies, our promises to customers, and our use of state-of-the-art technologies to make trust tangible — Sahyadri Farms has been leading the way on all fronts.",
    href: "/about-us/our-story",
  },
  {
    icon: Sprout,
    title: "Farm-to-Fork Traceability",
    desc: "Our farmers see what happens with their produce after it leaves their farm, and our consumers see details about their food, the farmer, and what happens with the money they pay.",
    href: "/traceability",
  },
  {
    icon: ShieldCheck,
    title: "Safety and Hygiene",
    desc: "At Sahyadri Farms, we ensure that we remain updated with the latest health norms. We follow updated FSSAI norms to ensure safety during all operations.",
    href: "/food-safety-and-quality",
  },
  {
    icon: Users,
    title: "Farmer-Led Initiative",
    desc: "Sahyadri Farms is an initiative fully led and managed by farmers who have complete understanding of the problems faced by small-landholding farmers.",
    href: "/about-us/our-story",
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading entrance
      gsap.fromTo(
        ".hiw-heading",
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

      // Cards — staggered scale + fade
      gsap.fromTo(
        ".hiw-card",
        { opacity: 0, y: 60, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".hiw-cards",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Step progress indicator animation
      if (trackRef.current && window.innerWidth >= 768) {
        gsap.fromTo(
          ".hiw-step-progress",
          { width: "0%" },
          {
            width: "100%",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 40%",
              end: "bottom 60%",
              scrub: 1,
            },
          }
        );
      }

      // Icon gentle float
      gsap.to(".hiw-icon", {
        y: -4,
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "sine.inOut",
        stagger: 0.3,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="infrastructure"
      className="py-16 md:py-28 bg-[#F5F5F5] px-4 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Heading with image-masked "Sahyadri Farms" */}
        <h2
          className="hiw-heading font-serif text-[#111111] text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center leading-[1.15] max-w-3xl mx-auto mb-4"
          style={{ opacity: 0 }}
        >
          Pillars of{" "}
          <span
            className="inline-block font-serif text-[40px] sm:text-[55px] md:text-[70px] lg:text-[90px] leading-[1.1]"
            style={{
              backgroundImage:
                "url('https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62860b7d011bc6885c2dc0a0_625cf16aadc2fc6ff317f79f_infrastructure.webp')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
            }}
          >
            Sahyadri Farms
          </span>
        </h2>

        {/* Sub-heading */}
        <p
          className="hiw-heading text-center text-[#555555] text-sm md:text-base max-w-md mx-auto mb-14"
          style={{ opacity: 0 }}
        >
          The core values that drive everything we do
        </p>

        {/* Progress bar */}
        <div className="hidden md:block max-w-xl mx-auto mb-12">
          <div className="h-[3px] bg-[#E5E5E5] rounded-full overflow-hidden">
            <div
              className="hiw-step-progress h-full bg-gradient-to-r from-[#3D6B2E] via-[#7AB33E] to-[#3D6B2E] rounded-full"
              style={{ width: "0%" }}
            />
          </div>
          <div className="flex justify-between mt-3">
            {pillars.map((pillar, i) => (
              <span
                key={i}
                className="text-[9px] font-semibold text-[#999999] uppercase tracking-widest"
              >
                {pillar.title.split(" ").slice(0, 2).join(" ")}
              </span>
            ))}
          </div>
        </div>

        {/* Cards grid — 4 columns */}
        <div
          ref={trackRef}
          className="hiw-cards grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5"
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="hiw-card group bg-white border border-[#E5E5E5] rounded-[24px] p-6 hover:shadow-lg hover:border-transparent transition-all duration-500 hover:-translate-y-2 flex flex-col"
                style={{ opacity: 0 }}
              >
                {/* Icon circle */}
                <div className="hiw-icon w-16 h-16 rounded-full border-2 border-[#3D6B2E]/20 bg-[#3D6B2E]/5 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#3D6B2E]/10 group-hover:border-[#3D6B2E]/30 transition-colors duration-300">
                  <Icon size={28} className="text-[#3D6B2E]" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-serif text-[#111111] text-lg text-center mb-4 leading-snug">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-[#555555] text-[13px] leading-relaxed text-center mb-6 flex-1">
                  {pillar.desc}
                </p>

                {/* CTA */}
                <Link
                  href={pillar.href}
                  className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#111111] border border-[#E5E5E5] rounded-full px-4 py-2 hover:bg-[#3D6B2E] hover:text-white hover:border-[#3D6B2E] transition-all duration-300 group/link mx-auto"
                >
                  Read More
                  <ArrowUpRight
                    size={13}
                    className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                  />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-10">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === 0 ? "w-8 bg-[#3D6B2E]" : "w-4 bg-[#D4D4D4]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
