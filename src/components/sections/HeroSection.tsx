"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Star, ArrowRight, Headphones } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ─── Entrance timeline ───
      const tl = gsap.timeline({ delay: 0.5 });

      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 80, clipPath: "inset(100% 0 0 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 1.2,
          ease: "power4.out",
        }
      )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
          "-=0.7"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          floatingCardRef.current,
          { opacity: 0, x: 60, rotateY: 15 },
          {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 1.0,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .fromTo(
          bottomBarRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out"},
          "-=0.5"
        );

      // ─── PIN + VIDEO SCALE-DOWN on scroll ───
      // Pin the hero section. While pinned, the video wrapper
      // scales from 1 → 0.82 and gains border-radius.
      // The scroll distance for the pin = 60% of viewport height.
      const pinDistance = window.innerHeight * 0.6;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${pinDistance}`,
        pin: true,
        pinSpacing: true, // push content below
        scrub: true,
      });

      // Video wrapper: scale down + add borderRadius
      gsap.fromTo(
        videoWrapperRef.current,
        {
          scale: 1,
          borderRadius: "0px",
        },
        {
          scale: 0.82,
          borderRadius: "28px",
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "-1px",
            end: `+=${pinDistance}`,
            scrub: 0.5,
          },
        }
      );

      // Fade out hero text content as the video scales down
      gsap.to(".hero-content", {
        opacity: 0,
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "-1px",
          end: `+=${pinDistance * 0.6}`, // text fades faster
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* ── VIDEO WRAPPER — this div gets the scale + borderRadius animation ── */}
      <div
        ref={videoWrapperRef}
        className="absolute inset-0 z-0 overflow-hidden will-change-transform"
        style={{ transformOrigin: "center center" }}
      >
        {/* Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/video/62551fa7bee8db16e944f95d_6825cb52cf8efd1fe4a10c30_hero-intro-v1-transcode.mp4"
          autoPlay
          muted
          loop
          playsInline
          poster="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d%2F6825cb52cf8efd1fe4a10c30_hero-intro-v1-poster-00001.jpg"
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.7) 100%)",
            opacity: 0.7,
          }}
        />
      </div>

      {/* ── MAIN CONTENT — bottom-left aligned ── */}
      <div className="hero-content relative z-20 flex-1 h-[calc(100vh-100px)] flex flex-col justify-end px-6 md:px-10 lg:px-16 pb-10 pt-24">
        <div className="max-w-[1280px] mx-auto w-full flex flex-col md:flex-row items-end justify-between gap-8">
          {/* Left: Text content */}
          <div className="max-w-2xl">
            <h1
              ref={headingRef}
              className="font-serif text-white text-[32px] sm:text-[44px] md:text-[56px] lg:text-[72px] leading-[1.05] mb-5 tracking-[-0.02em]"
              style={{ opacity: 0 }}
            >
              From Our Farms
              <br />
              To The World{" "}
              <em className="text-[#EAB308]">With Care.</em>
            </h1>

            <p
              ref={subRef}
              className="text-white/65 text-sm md:text-base font-light max-w-md mb-8 leading-relaxed"
              style={{ opacity: 0 }}
            >
              Sahyadri Frams is a Farmer-owned company committed to delivery premium quality fruits from Maharastra to global markets.
            </p>

            {/* CTA buttons row */}
            <div
              ref={ctaRef}
              className="flex flex-wrap items-center gap-4"
              style={{ opacity: 0 }}
            >
              <Link
                href="#about"
                className="group inline-flex items-center gap-2.5 bg-[#EAB308] hover:bg-[#CA9E00] text-black font-semibold text-sm px-6 py-3 rounded-full transition-all duration-200 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)]"
              >
                Explore
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>

            </div>
          </div>

          {/* Right: Floating trust card */}
          <div
            ref={floatingCardRef}
            className="hidden md:block"
            style={{ opacity: 0 }}
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-[20px] p-4 w-[240px] shadow-2xl">
              {/* Produce images row */}
              <div className="flex gap-2 mb-3">
                <div className="w-[70px] h-[70px] rounded-[12px] overflow-hidden">
                  <img
                    src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c9321900d229963842c0_18%2C000%2B%20Registered%20farmers.webp"
                    alt="Fresh produce"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[70px] h-[70px] rounded-[12px] overflow-hidden">
                  <img
                    src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6321c9156a14a539808460e5_42%2BCountries%20served.webp"
                    alt="Fresh vegetables"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-[70px] h-[70px] rounded-[12px] overflow-hidden">
                  <img
                    src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62bc3cf06d06e555c4fb9205_Frame%2055.webp"
                    alt="Juice products"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={13}
                    className="text-[#EAB308] fill-[#EAB308]"
                  />
                ))}
                <span className="text-white/60 text-xs ml-1">5.0</span>
              </div>

              {/* Trust text */}
              <p className="text-white text-sm font-semibold leading-tight">
                Trusted by 18,000+
              </p>
              <p className="text-white/50 text-xs">Registered Farmers</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM PARTNER LOGOS BAR ── */}
      <div
        ref={bottomBarRef}
        className="hero-content z-21"
        style={{ opacity: 0 }}
      >
        <div className="hidden sm:grid grid-cols-5 max-w-[420px] ml-4 md:ml-20 mb-10 rounded-[20px] bg-white/10 backdrop-blur-sm px-4 md:px-6 lg:px-8 py-4 items-center gap-6 md:gap-10 overflow-hidden">
          {[
            { name: "Tesco", src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/64706fd485072710b1b64913_5.png" },
            { name: "Waitrose", src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/64706fce85072710b1b64581_2.png" },
            { name: "Reliance", src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/64706fd455598689d5ae6f25_9.png" },
            { name: "Dole", src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/64706fcf50825663928ab673_16.png" },
            { name: "Metro", src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/64706fd43f6ba168310e8626_11.png" },
          ].map((logo) => (
            <img
              key={logo.name}
              src={logo.src}
              alt={logo.name}
              className="h-6 md:h-8 w-auto opacity-1000 hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
