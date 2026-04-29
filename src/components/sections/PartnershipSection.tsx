"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sprout, Building2, ShieldCheck, Truck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Sprout,
    title: "Farmer First",
    desc: "We grow together with our farmers",
  },
  {
    icon: Building2,
    title: "Advanced Infrastructure",
    desc: "Modern packhouses, cold storage & processing units",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "International quality standards",
  },
  {
    icon: Truck,
    title: "Timely Delivery",
    desc: "Reliable supply chain globally",
  },
];

export function PartnershipSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left card entrance
      gsap.fromTo(
        ".ps-dark-card",
        { opacity: 0, x: -50, rotateY: 8 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Right content entrance
      gsap.fromTo(
        ".ps-right",
        { opacity: 0, x: 40 },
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

      // Feature items stagger
      gsap.fromTo(
        ".ps-feature",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".ps-features",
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
      id="partnership"
      className="py-16 md:py-24 bg-white px-4 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          {/* ── LEFT: Dark card with image ── */}
          <div
            className="ps-dark-card relative rounded-[28px] overflow-hidden min-h-[380px] md:min-h-[460px] flex flex-col justify-end p-6 md:p-8"
            style={{ opacity: 0 }}
          >
            {/* Background image */}
            <img
              src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62860b7d011bc6885c2dc0a0_625cf16aadc2fc6ff317f79f_infrastructure.webp"
              alt="Sahyadri Farms aerial"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

            {/* Content on top of image */}
            <div className="relative z-10">
              <h3 className="font-serif text-white text-xl sm:text-2xl md:text-3xl leading-[1.2] mb-4">
                Our Strength Lies
                <br />
                in Our Quality
              </h3>
              <p className="text-white/65 text-sm leading-relaxed mb-6 max-w-sm">
                Sustainable farming, modern practices and farmer partnership are
                at the heart of everything we do.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-medium text-white bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                  Sustainable
                </span>
                <span className="text-[11px] font-medium text-black bg-[#EAB308] px-3 py-1.5 rounded-full">
                  Innovation
                </span>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Text + features ── */}
          <div className="ps-right flex flex-col justify-center" style={{ opacity: 0 }}>
            <p className="text-xs font-semibold text-[#3D6B2E] tracking-widest uppercase mb-4">
              Why Partner With Us
            </p>
            <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-[38px] leading-[1.2] mb-4">
              Farm to Global Excellence
            </h2>
            <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8] mb-8 max-w-md">
              From cultivation to cold storage and export, we ensure the highest
              quality at every step.
            </p>

            {/* Feature grid */}
            <div className="ps-features grid grid-cols-2 gap-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="ps-feature bg-[#F5F5F5] rounded-[16px] p-4 border border-[#E5E5E5] hover:shadow-md hover:border-transparent transition-all duration-300"
                    style={{ opacity: 0 }}
                  >
                    <div className="w-9 h-9 rounded-full bg-[#3D6B2E]/10 flex items-center justify-center mb-3">
                      <Icon size={16} className="text-[#3D6B2E]" />
                    </div>
                    <p className="text-sm font-semibold text-[#111111] mb-1">
                      {feature.title}
                    </p>
                    <p className="text-xs text-[#999999] leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
