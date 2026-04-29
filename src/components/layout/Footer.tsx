"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Produce", href: "#produce" },
  { label: "Partnership", href: "#partnership" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "mailto:info@sahyadrifarms.com" },
];

const footerColumns = {
  about: [
    { label: "Our Story", href: "/about-us/our-story" },
    { label: "Our Team", href: "/about-us/our-team" },
    { label: "Milestones", href: "/about-us/milestones" },
    { label: "Infrastructure", href: "/post-harvest-infrastructure" },
  ],
  products: [
    { label: "Fresh Fruits", href: "/products/fresh-fruits" },
    { label: "Processed Foods", href: "/products/processed-fruits-and-vegetables" },
    { label: "Dry Fruits", href: "/products/dry-fruits" },
    { label: "BioActives", href: "/bio-actives" },
    { label: "Juice Farm", href: "/juice-farm" },
  ],
  company: [
    { label: "Food Safety", href: "/food-safety-and-quality" },
    { label: "Traceability", href: "/traceability" },
    { label: "Careers", href: "https://www.sahyadrifarms.com/careers" },
    { label: "Investors", href: "/investor-relations" },
    { label: "PR & Media", href: "/pr-and-media" },
  ],
};

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on the landscape image
      if (imgRef.current) {
        gsap.to(imgRef.current, {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      // CTA heading entrance
      gsap.fromTo(
        ".footer-cta-text",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-cta",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Glassy container entrance
      gsap.fromTo(
        ".footer-glass",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-glass",
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".footer-cols > div",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".footer-cols",
            start: "top 95%",
            once: true,
          },
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative">
      {/* ═══════════════════════════════════════════════
          SECTION 1: CTA Text — light background, above the image
          ═══════════════════════════════════════════════ */}
      <div className="footer-cta bg-white text-center px-6 md:px-16 pt-16 md:pt-24 pb-0">
        <h2
          className="footer-cta-text font-serif text-[#111111] text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-[1.15] max-w-2xl mx-auto mb-5"
          style={{ opacity: 0 }}
        >
          From Farms, To Table
          <br />
          With Care
        </h2>
        <p
          className="footer-cta-text text-[#555555] text-sm md:text-base max-w-md mx-auto mb-8"
          style={{ opacity: 0 }}
        >
          Join thousands of farmers using modern solutions to grow more with
          less.
        </p>
        <Link
          href="/about-us/our-story"
          className="footer-cta-text inline-flex items-center gap-2 bg-[#EAB308] hover:bg-[#CA9E00] text-black font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)]"
          style={{ opacity: 0 }}
        >
          Know More <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* ═══════════════════════════════════════════════
          SECTION 2: Farm landscape image — clearly visible
          The glassy footer overlaps the bottom of this image
          ═══════════════════════════════════════════════ */}
      <div className="relative">
        {/* The landscape image */}
        <div className="relative h-[400px] md:h-[420px] overflow-hidden bg-[#F5F5F5]">
          <img
            ref={imgRef}
            src="/images/footer_img.webp"
            alt="Sahyadri Farms landscape"
            className="w-full h-[120%] object-cover object-bottom"
          />
        </div>

        {/* ═══════════════════════════════════════════════
            SECTION 3: Glassy container — overlaps the bottom of the image
            Gradient: transparent at top (see-through to mountains) → dark at bottom
            ═══════════════════════════════════════════════ */}
        <div className="footer-glass relative -mt-40 md:-mt-52 rounded-t-[28px] overflow-hidden" style={{ opacity: 0 }}>
          {/* Glassy gradient background */}
          <div
            className="absolute inset-0 backdrop-blur-md"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.4) 20%, rgba(0,0,0,0.72) 45%, rgba(0,0,0,0.88) 70%, rgba(0,0,0,0.95) 100%)",
            }}
          />

          {/* ─── Content inside the glass ─── */}
          <div className="relative z-10">
            {/* Subscribe bar */}
            <div className="px-6 md:px-12 pt-8 md:pt-10 pb-6">
              <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-5 border-b border-white/10 pb-6">
                <p className="text-white/90 text-sm md:text-base font-medium tracking-wide">
                  Join Our Farming Community Today
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <input
                    type="email"
                    placeholder="Enter Your Email Address"
                    className="bg-white/8 backdrop-blur-sm text-white placeholder:text-white/35 text-sm px-5 py-2.5 rounded-full border border-white/15 outline-none focus:border-white/40 transition-colors w-full sm:w-72"
                  />
                  <button className="flex items-center justify-center gap-2 bg-[#EAB308] hover:bg-[#CA9E00] text-black font-semibold text-sm px-6 py-2.5 rounded-full transition-colors duration-200 whitespace-nowrap">
                    Submit <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* Brand + tagline */}
            <div className="px-6 md:px-12 pb-8">
              <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
                {/* Logo + giant brand name */}
                <div>
                  <img
                    src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6290992344bf50ad451c7f1f_625cf519082278b79e72983f_Sahyadri_logo_size_5.54_in%20(1)-ai.svg"
                    alt="Sahyadri"
                    className="h-10 md:h-20 w-auto mb-2"
                  />
                  <span className="font-serif text-white text-4xl sm:text-5xl md:text-6xl lg:text-[80px] tracking-tight leading-none select-none block">
                    Sahyadri Farms
                  </span>
                </div>

                {/* Tagline */}
                <div className="text-left md:text-right max-w-xs md:pb-2">
                  <p className="text-white/60 text-sm font-light leading-relaxed">
                    Empowering farmers with sustainable solutions and modern
                    technology for a better agricultural future.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer columns */}
            <div className="px-6 md:px-12 pb-6">
              <div className="footer-cols max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/8 pt-8">
                {/* Address */}
                <div>
                  <h4 className="text-[11px] font-semibold tracking-widest uppercase text-white/45 mb-4">
                    Address
                  </h4>
                  <p className="text-sm text-white/35 leading-relaxed mb-3">
                    Gat No 314/1, A/p Mohadi, Tal. Dindori,
                    <br />
                    Dist. Nashik, Maharashtra 422207
                  </p>
                  <p className="text-sm text-white/35">
                    <a
                      href="mailto:info@sahyadrifarms.com"
                      className="hover:text-white transition-colors"
                    >
                      info@sahyadrifarms.com
                    </a>
                  </p>
                  <p className="text-sm text-white/35 mt-1">
                    <a
                      href="tel:1800212002020"
                      className="hover:text-white transition-colors"
                    >
                      1800 212 002 020
                    </a>
                  </p>
                </div>

                {/* About */}
                <div>
                  <h4 className="text-[11px] font-semibold tracking-widest uppercase text-white/45 mb-4">
                    About
                  </h4>
                  <ul className="space-y-2.5 list-none">
                    {footerColumns.about.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-white/35 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Products */}
                <div>
                  <h4 className="text-[11px] font-semibold tracking-widest uppercase text-white/45 mb-4">
                    Products
                  </h4>
                  <ul className="space-y-2.5 list-none">
                    {footerColumns.products.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-white/35 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Company */}
                <div>
                  <h4 className="text-[11px] font-semibold tracking-widest uppercase text-white/45 mb-4">
                    Company
                  </h4>
                  <ul className="space-y-2.5 list-none">
                    {footerColumns.company.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-white/35 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom nav bar */}
            <div className="border-t border-white/8">
              <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Nav links with / separators */}
                <div className="flex flex-wrap items-center gap-0">
                  {navLinks.map((link, i) => (
                    <span key={link.label} className="flex items-center">
                      <Link
                        href={link.href}
                        className="text-xs text-white/35 hover:text-white transition-colors px-3 py-1"
                      >
                        {link.label}
                      </Link>
                      {i < navLinks.length - 1 && (
                        <span className="text-white/15 text-xs">/</span>
                      )}
                    </span>
                  ))}
                </div>

                {/* Copyright */}
                <p className="text-[11px] text-white/25">
                  © {new Date().getFullYear()} Sahyadri Farms Post Harvest Care
                  Ltd.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
