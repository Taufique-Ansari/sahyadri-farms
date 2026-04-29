"use client";
import { logos } from "@/data/partners";

export function PartnersBar() {
  return (
    <section className="py-6 bg-[#F5F5F5] border-y border-[#E5E5E5] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 mb-6">
        <p className="text-xs font-medium text-[#999999] tracking-widest uppercase text-center">
          Trusted by global leaders in retail and food
        </p>
      </div>

      {/* Marquee wrapper */}
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex gap-16 items-center animate-marquee whitespace-nowrap">
          {[...logos, ...logos].map((logo, i) => (
            <img
              key={i}
              src={logo.src}
              alt={logo.name}
              className="h-15 w-auto object-contain grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300 flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
