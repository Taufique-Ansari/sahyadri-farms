"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Produce", href: "#produce" },
  { label: "Partnership", href: "#partnership" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Entrance animation
  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { opacity: 0, y: -30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out" }
    );
  }, []);

  // Smooth scroll to section for hash links
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (href.startsWith("#")) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    []
  );

  // Open / Close mobile menu with GSAP
  const openMenu = useCallback(() => {
    setMobileOpen(true);
    // Prevent body scroll
    document.body.style.overflow = "hidden";

    // Build timeline after DOM updates
    requestAnimationFrame(() => {
      if (!overlayRef.current || !menuItemsRef.current) return;

      const tl = gsap.timeline();
      tlRef.current = tl;

      // Overlay slides in from top
      tl.fromTo(
        overlayRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
      );

      // Menu items stagger in
      const items = menuItemsRef.current.querySelectorAll(".mobile-menu-item");
      tl.fromTo(
        items,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.08,
        },
        "-=0.2"
      );

      // Bottom section
      tl.fromTo(
        ".mobile-menu-bottom",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
        "-=0.3"
      );
    });
  }, []);

  const closeMenu = useCallback(() => {
    if (!overlayRef.current) {
      setMobileOpen(false);
      document.body.style.overflow = "";
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setMobileOpen(false);
        document.body.style.overflow = "";
      },
    });

    tl.to(overlayRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.3,
      ease: "power2.in",
    });
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`
          fixed top-1 left-0 right-0 z-50
          flex items-center justify-center
          px-3 md:px-10 transition-all duration-500
          max-w-[100vw] overflow-hidden
          ${scrolled ? "" : "bg-transparent h-[80px]"}
        `}
        style={{ opacity: 0 }}
      >
        {/* Center: Nav links as capsule pills — desktop only */}
        <div
          className={`hidden md:flex items-center gap-2 rounded-full px-1.5 py-1.5 transition-all duration-300 ${
            scrolled
              ? "bg-white/10 backdrop-blur-md"
              : "bg-white/10 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 mx-2">
            <div className="flex items-center gap-2 transition-all duration-300">
              <img
                src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6290992344bf50ad451c7f1f_625cf519082278b79e72983f_Sahyadri_logo_size_5.54_in%20(1)-ai.svg"
                alt="Sahyadri Farms"
                className="h-15 w-auto transition-all duration-300"
              />
            </div>
          </Link>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`
                text-[13px] font-medium px-4 py-2 rounded-full transition-all duration-200 cursor-pointer
                ${
                  scrolled
                    ? "text-[#111111] hover:text-[#111111] hover:bg-white"
                    : "text-black hover:text-white hover:bg-white/15"
                }
              `}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile: Logo + Hamburger */}
        <div className="md:hidden flex items-center justify-between w-full bg-white/10 backdrop-blur-sm rounded-full p-2">
          <Link href="/" className="flex items-center">
            <img
              src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6290992344bf50ad451c7f1f_625cf519082278b79e72983f_Sahyadri_logo_size_5.54_in%20(1)-ai.svg"
              alt="Sahyadri Farms"
              className={`h-10 w-auto transition-all duration-300`}
            />
          </Link>
          <button
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
              scrolled
                ? "bg-white/10 backdrop-blur-sm"
                : "bg-white/10 backdrop-blur-sm"
            }`}
            onClick={mobileOpen ? closeMenu : openMenu}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X
                size={20}
                className={scrolled ? "text-[#111111]" : "text-white"}
              />
            ) : (
              <Menu
                size={20}
                className={scrolled ? "text-[#111111]" : "text-white"}
              />
            )}
          </button>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════
          FULL-SCREEN GLASSY MOBILE MENU
          ═══════════════════════════════════════════════ */}
      {mobileOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[60] md:hidden"
          style={{ opacity: 0 }}
        >
          {/* Glassy background — same treatment as footer */}
          <div
            className="absolute inset-0 backdrop-blur-xl"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.75) 40%, rgba(0,0,0,0.85) 100%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full px-6 pt-6 pb-8">
            {/* Top bar: Logo + Close */}
            <div className="flex items-center justify-between mb-12">
              <Link
                href="/"
                className="flex items-center"
                onClick={closeMenu}
              >
                <img
                  src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6290992344bf50ad451c7f1f_625cf519082278b79e72983f_Sahyadri_logo_size_5.54_in%20(1)-ai.svg"
                  alt="Sahyadri Farms"
                  className="h-10 w-auto"
                />
              </Link>
              <button
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Nav links — large, staggered */}
            <div ref={menuItemsRef} className="flex-1 flex flex-col justify-center gap-1">
              {navLinks.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="mobile-menu-item group flex items-center justify-between py-4 border-b border-white/8"
                  onClick={(e) => {
                    handleNavClick(e, link.href);
                    closeMenu();
                  }}
                  style={{ opacity: 0 }}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-white/30 text-xs font-mono">
                      0{i + 1}
                    </span>
                    <span className="text-white text-2xl sm:text-3xl font-serif group-hover:text-[#EAB308] transition-colors duration-200">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-white/30 group-hover:text-[#EAB308] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  />
                </a>
              ))}
            </div>

            {/* Bottom section: contact + CTA */}
            <div className="mobile-menu-bottom pt-6 border-t border-white/10" style={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1">
                    Contact
                  </p>
                  <a
                    href="mailto:info@sahyadrifarms.com"
                    className="text-white/70 text-sm hover:text-white transition-colors"
                  >
                    info@sahyadrifarms.com
                  </a>
                </div>
                <a
                  href="tel:1800212002020"
                  className="text-white/70 text-sm hover:text-white transition-colors"
                >
                  1800 212 002 020
                </a>
              </div>
              <Link
                href="/about-us/our-story"
                className="flex items-center justify-center gap-2 w-full bg-[#EAB308] hover:bg-[#CA9E00] text-black font-semibold text-sm px-6 py-3.5 rounded-full transition-colors duration-200"
                onClick={closeMenu}
              >
                Get Started <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
