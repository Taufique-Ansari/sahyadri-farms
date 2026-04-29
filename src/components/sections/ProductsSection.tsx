"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { products } from "@/data/products";

gsap.registerPlugin(ScrollTrigger);

export function ProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".prod-heading",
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

      // Cards slide in from right with stagger
      gsap.fromTo(
        ".prod-card",
        { opacity: 0, x: 60, rotateY: 8 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".prod-track",
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const scroll = (dir: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;
    const amount = 320;
    track.scrollBy({
      left: dir === "next" ? amount : -amount,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="products"
      className="py-16 md:py-28 bg-white px-6 md:px-16 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <h2
            className="prod-heading font-serif text-[#111111] text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-lg"
            style={{ opacity: 0 }}
          >
            Complete Solutions for
            <br />
            Modern Agriculture
          </h2>
          <div className="flex gap-3 flex-shrink-0">
            <button
              onClick={() => scroll("prev")}
              className="w-10 h-10 rounded-full border border-[#E5E5E5] flex items-center justify-center hover:bg-[#F5F5F5] transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll("next")}
              className="w-10 h-10 rounded-full bg-[#EAB308] hover:bg-[#CA9E00] flex items-center justify-center transition-colors"
            >
              <ChevronRight size={16} className="text-black" />
            </button>
          </div>
        </div>

        {/* Cards track */}
        <div
          ref={trackRef}
          className="prod-track flex gap-4 overflow-x-auto scrollbar-hide pb-2"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {products.map((product, i) => (
            <div
              key={product.id}
              className={`
                prod-card flex-shrink-0 rounded-[28px] overflow-hidden border border-[#E5E5E5] cursor-pointer
                transition-all duration-500 ease-in-out group
                ${i === activeIdx ? "w-[280px] md:w-96 shadow-lg border-transparent" : "w-40 md:w-52 hover:shadow-md"}
              `}
              style={{ opacity: 0, scrollSnapAlign: "start" }}
              onClick={() => setActiveIdx(i)}
            >
              {/* Image */}
              <div
                className={`relative bg-[#E8EFE4] overflow-hidden transition-all duration-500 ${
                  i === activeIdx ? "h-56" : "h-48"
                }`}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Expanded card overlay */}
                {i === activeIdx && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                )}
                {/* Category tag overlay */}
                {i === activeIdx && (
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-semibold text-white bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      {product.category}
                    </span>
                  </div>
                )}
                {/* Tag bottom-right */}
                {i === activeIdx && (
                  <div className="absolute bottom-4 right-4">
                    <span className="text-[10px] font-semibold text-black bg-[#EAB308] px-3 py-1 rounded-full">
                      {product.tag}
                    </span>
                  </div>
                )}
              </div>

              {/* Card body */}
              <div className="p-4 bg-white">
                {i !== activeIdx && (
                  <p className="text-[10px] text-[#999999] font-medium mb-1 uppercase tracking-wider">
                    {product.category}
                  </p>
                )}
                <h3
                  className={`font-serif text-[#111111] leading-snug mb-2 ${
                    i === activeIdx ? "text-lg" : "text-sm"
                  }`}
                >
                  {product.title}
                </h3>
                {/* Only show in expanded state */}
                {i === activeIdx && (
                  <>
                    <p className="text-xs text-[#555555] leading-relaxed mb-4">
                      {product.desc}
                    </p>
                    <div className="flex items-center justify-between">
                      <Link
                        href={product.href}
                        className="flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#EAB308] transition-colors group/link"
                      >
                        Learn more about {product.title.split(" ")[0].toLowerCase()}
                        <ArrowUpRight
                          size={13}
                          className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                        />
                      </Link>
                      <div className="w-8 h-8 rounded-full bg-[#EAB308] flex items-center justify-center">
                        <ArrowUpRight size={14} className="text-black" />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
