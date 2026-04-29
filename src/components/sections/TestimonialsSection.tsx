"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, MessageCircle, ArrowUpRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";

gsap.registerPlugin(ScrollTrigger);

function TestimonialCard({
  t,
}: {
  t: (typeof testimonials)[number];
}) {
  return (
    <div className="t-card flex-shrink-0 w-[340px] md:w-[400px] bg-white rounded-[28px] p-5 border border-[#E5E5E5] hover:shadow-md transition-shadow duration-300">
      {/* Header row */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Avatar fallback — initials */}
          <div className="w-9 h-9 rounded-full bg-[#3D6B2E] flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">
              {t.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#111111] leading-tight">
              {t.name}
            </p>
            <p className="text-xs text-[#999999]">{t.role}</p>
          </div>
        </div>
        <ArrowUpRight size={14} className="text-[#999999] mt-1" />
      </div>

      {/* Review text */}
      <p className="text-sm text-[#333333] leading-relaxed mb-4">
        &ldquo;{t.text}&rdquo;
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-[#E5E5E5]">
        <div className="flex items-center gap-4 text-xs text-[#999999]">
          <span className="flex items-center gap-1">
            <Heart size={12} /> {t.likes}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle size={12} /> {t.comments}
          </span>
        </div>
        <span className="text-xs text-[#999999]">Verified Farmer</span>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  // Split testimonials into two rows
  const row1Data = testimonials.slice(0, 3);
  const row2Data = testimonials.slice(3, 6);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading entrance
      gsap.fromTo(
        ".t-heading",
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

      // Row 1: base CSS animation scrolls LEFT. On scroll, add extra translateX (speed boost)
      if (row1Ref.current) {
        gsap.to(row1Ref.current, {
          x: -350,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      // Row 2: base CSS animation scrolls RIGHT. On scroll, add extra translateX opposite direction
      if (row2Ref.current) {
        gsap.to(row2Ref.current, {
          x: 350,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-16 md:py-24 bg-[#F5F5F5] overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 text-center mb-14">
        <p
          className="t-heading text-xs font-semibold text-[#EAB308] tracking-widest uppercase mb-3"
          style={{ opacity: 0 }}
        >
          Testimonial
        </p>
        <h2
          className="t-heading font-serif text-[#111111] text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4"
          style={{ opacity: 0 }}
        >
          Trusted by Farmers Worldwide
        </h2>
        <p
          className="t-heading text-[#555555] text-base max-w-md mx-auto"
          style={{ opacity: 0 }}
        >
          Hear directly from farmers transforming their fields with inclusive
          agriculture.
        </p>
      </div>

      {/* ── ROW 1: Marquee scrolling LEFT ── */}
      <div className="relative mb-5 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div
          ref={row1Ref}
          className="flex gap-5 animate-marquee-left"
        >
          {/* Duplicate items 3x for seamless loop */}
          {[...row1Data, ...row1Data, ...row1Data, ...row1Data].map((t, i) => (
            <TestimonialCard key={`r1-${i}`} t={t} />
          ))}
        </div>
      </div>

      {/* ── ROW 2: Marquee scrolling RIGHT ── */}
      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        <div
          ref={row2Ref}
          className="flex gap-5 animate-marquee-right"
        >
          {/* Duplicate items 3x for seamless loop */}
          {[...row2Data, ...row2Data, ...row2Data, ...row2Data].map((t, i) => (
            <TestimonialCard key={`r2-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
