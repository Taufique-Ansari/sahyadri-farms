"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const produce = [
  {
    title: "Grapes",
    desc: "Sweet, juicy and naturally delicious.",
    image:
      "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600&h=400&fit=crop",
    href: "/products/fresh-fruits",
  },
  {
    title: "Pomegranates",
    desc: "Juicy, healthy and rich in antioxidants.",
    image:
      "https://media.istockphoto.com/id/1075315726/photo/red-grown-fruits-on-the-tree-in-the-farm.webp?a=1&b=1&s=612x612&w=0&k=20&c=u_fzf7xBB4fUn8_MiFvu97CD04fdAOs_ogvXndehgA8=",
    href: "/products/fresh-fruits",
  },
  {
    title: "Citrus",
    desc: "Refreshing, juicy and full of goodness.",
    image:
      "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=600&h=400&fit=crop",
    href: "/products/fresh-fruits",
  },
  {
    title: "Onions",
    desc: "Farm-fresh and flavourful.",
    image:
      "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&h=400&fit=crop",
    href: "/products/fresh-fruits",
  },
];

export function ProduceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".produce-heading",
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

      gsap.fromTo(
        ".produce-card",
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".produce-track",
            start: "top 85%",
            once: true,
          },
        }
      );

      // Subtle image parallax inside each card
      gsap.utils.toArray<HTMLElement>(".produce-card-img").forEach((img) => {
        gsap.to(img, {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest(".produce-card"),
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const scroll = (dir: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: dir === "next" ? 320 : -320,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="produce"
      className="py-16 md:py-24 bg-[#F5F5F5] px-4 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="produce-heading text-xs font-semibold text-[#3D6B2E] tracking-widest uppercase mb-3" style={{ opacity: 0 }}>
              Our Produce
            </p>
            <h2
              className="produce-heading font-serif text-[#111111] text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.1]"
              style={{ opacity: 0 }}
            >
              Premium Produce.
              <br />
              Global Quality.
            </h2>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button
              onClick={() => scroll("prev")}
              className="w-10 h-10 rounded-full border border-[#E5E5E5] bg-white flex items-center justify-center hover:bg-[#F5F5F5] transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll("next")}
              className="w-10 h-10 rounded-full bg-[#3D6B2E] hover:bg-[#2E5422] flex items-center justify-center transition-colors"
            >
              <ChevronRight size={16} className="text-white" />
            </button>
          </div>
        </div>

        {/* Cards track */}
        <div
          ref={trackRef}
          className="produce-track flex gap-5 overflow-x-auto scrollbar-hide pb-4"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {produce.map((item) => (
            <div
              key={item.title}
              className="produce-card flex-shrink-0 w-[260px] sm:w-[280px] md:w-[300px] bg-white rounded-[24px] overflow-hidden border border-[#E5E5E5] hover:shadow-lg hover:border-transparent transition-all duration-300 group"
              style={{ opacity: 0, scrollSnapAlign: "start" }}
            >
              {/* Image */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="produce-card-img w-full h-[120%] object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-serif text-[#111111] text-lg mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#999999] mb-4">{item.desc}</p>
                <Link
                  href={item.href}
                  className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D6B2E] hover:text-[#2E5422] transition-colors"
                >
                  View More
                  <ArrowRight
                    size={12}
                    className="group-hover/link:translate-x-0.5 transition-transform"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
