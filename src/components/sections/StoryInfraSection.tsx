"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function StoryInfraSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Row 1: text slides in from left, image from right
      gsap.fromTo(
        ".story-text",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".story-row",
            start: "top 78%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".story-img",
        { opacity: 0, x: 50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".story-row",
            start: "top 78%",
            once: true,
          },
        }
      );

      // Row 2: image slides in from left, text from right
      gsap.fromTo(
        ".infra-img",
        { opacity: 0, x: -50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".infra-row",
            start: "top 78%",
            once: true,
          },
        }
      );
      gsap.fromTo(
        ".infra-text",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".infra-row",
            start: "top 78%",
            once: true,
          },
        }
      );

      // Subtle parallax on images
      gsap.to(".story-img img", {
        y: -30,
        scrollTrigger: {
          trigger: ".story-row",
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
      gsap.to(".infra-img img", {
        y: -30,
        scrollTrigger: {
          trigger: ".infra-row",
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-white px-4 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto space-y-16 md:space-y-24">
        {/* ═══════════ ROW 1: About Sahyadri Farms ═══════════ */}
        <div className="story-row grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Text */}
          <div className="story-text" style={{ opacity: 0 }}>
            <p className="text-xs font-semibold text-[#3D6B2E] tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-[38px] leading-[1.2] mb-6">
              About Sahyadri Farms
            </h2>
            <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8] mb-5">
              Sahyadri is India&apos;s largest integrated platform for fruits and
              vegetables. The company, through its unique inclusive partnership
              with farmers, has built strong capabilities in areas of primary
              processing of F&amp;V, semi-processed products like frozen &amp;
              aseptic, processed products like fruit jams, tomato ketchup, fruit
              beverages, and F&amp;V waste processing under an integrated zero
              discharge processing facility.
            </p>
            <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8] mb-8">
              Sahyadri Farms began with the mission to ensure that the
              small-landholding farmers of India are given fair compensation for
              their produce and labour — while adhering to global standards of
              agricultural practices, world-class infrastructure, and
              international food safety standards.
            </p>
            <Link
              href="/about-us/our-story"
              className="group inline-flex items-center gap-2 bg-[#3D6B2E] hover:bg-[#2E5422] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(61,107,46,0.25)]"
            >
              Our Story
              <ArrowRight
                size={15}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </div>

          {/* Right: Image */}
          <div
            className="story-img rounded-[24px] overflow-hidden h-[320px] md:h-[420px]"
            style={{ opacity: 0 }}
          >
            <img
              src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62860b7d011bc6885c2dc0a0_625cf16aadc2fc6ff317f79f_infrastructure.webp"
              alt="Sahyadri Farms aerial view of Mohadi facility"
              className="w-full h-[120%] object-cover object-center"
            />
          </div>
        </div>

        {/* ═══════════ ROW 2: Infrastructure & Technology ═══════════ */}
        <div className="infra-row grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Left: Image */}
          <div
            className="infra-img rounded-[24px] overflow-hidden h-[320px] md:h-[420px] order-2 md:order-1"
            style={{ opacity: 0 }}
          >
            <img
              src="https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62d697ad5c7be30468ad056c_Artboard%201.webp"
              alt="Sustainable farming — young seedling growing"
              className="w-full h-[120%] object-cover object-center"
            />
          </div>

          {/* Right: Text */}
          <div
            className="infra-text order-1 md:order-2"
            style={{ opacity: 0 }}
          >
            <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-[38px] leading-[1.2] mb-8">
              Infrastructure and Technology
            </h2>

            {/* Infrastructure */}
            <div className="mb-8">
              <h3 className="text-[#3D6B2E] font-semibold text-base mb-3">
                Infrastructure
              </h3>
              <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8]">
                We invite you to visit our world-class infrastructure at Mohadi,
                Nashik, where we have installed state-of-the-art facilities to
                ensure that we work at necessary scales and guarantee safety and
                quality to our customers.
              </p>
            </div>

            {/* Technology */}
            <div className="mb-8">
              <h3 className="text-[#3D6B2E] font-semibold text-base mb-3">
                Technology
              </h3>
              <p className="text-[#555555] text-sm md:text-[15px] leading-[1.8]">
                From ensuring our farmers receive complete monitoring of growing
                practices, to implementation of SAP and 100% real-time traceable
                supply chain software — we have ensured that technology is
                encoded in our DNA, giving full transparency to our farmers and
                consumers.
              </p>
            </div>

            <Link
              href="/post-harvest-infrastructure"
              className="group inline-flex items-center gap-2 bg-[#3D6B2E] hover:bg-[#2E5422] text-white font-semibold text-sm px-6 py-3 rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(61,107,46,0.25)]"
            >
              Read More
              <ArrowRight
                size={15}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
