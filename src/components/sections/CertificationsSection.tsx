"use client";

const certLinks = [
  {
    name: "FSSAI",
    src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62df96d8e483793a8c5887f9_Sahyadri%20Farms_Certifications_800x800_26-07-2022-01.webp",
    href: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6888a8b4c72dc800e5b71dce_FSSAI%20License.pdf",
  },
  {
    name: "APEDA",
    src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62df96d8531f941b5bad02a3_Sahyadri%20Farms_Certifications_800x800_26-07-2022-02.webp",
    href: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/6888a9348c23dc8d474bb93c_APEDA%20Certificate.pdf",
  },
  {
    name: "FSSC 22000",
    src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62df96d7d1d3f87dbaac84ab_Sahyadri%20Farms_Certifications_800x800_26-07-2022-04.webp",
    href: "#",
  },
  {
    name: "BRCGS",
    src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62df96d8ba5843445573a710_Sahyadri%20Farms_Certifications_800x800_26-07-2022-03.webp",
    href: "#",
  },
  {
    name: "Global GAP",
    src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62df96d88c33b816199873fc_Sahyadri%20Farms_Certifications_800x800_26-07-2022-06.webp",
    href: "#",
  },
  {
    name: "Fairtrade",
    src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62df96d8126d1237228f54f8_Sahyadri%20Farms_Certifications_800x800_26-07-2022-08.webp",
    href: "#",
  },
  {
    name: "Tesco Nurture",
    src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62df96d7126d120ad58f54df_Sahyadri%20Farms_Certifications_800x800_26-07-2022-09.webp",
    href: "#",
  },
  {
    name: "FSC",
    src: "https://cdn.prod.website-files.com/62551fa7bee8db16e944f95d/62df96d84b787c7d07932994_Sahyadri%20Farms_Certifications_800x800_26-07-2022-07.webp",
    href: "#",
  },
];

export function CertificationsSection() {
  return (
    <section className="py-16 md:py-20 bg-white px-6 md:px-16">
      <div className="max-w-[1280px] mx-auto text-center">
        <p className="text-xs font-semibold text-[#EAB308] tracking-widest uppercase mb-3">
          Quality Assured
        </p>
        <h2 className="font-serif text-[#111111] text-2xl sm:text-3xl md:text-4xl mb-12">
          Our Licences & Certifications
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6 items-center justify-items-center">
          {certLinks.map((cert) => (
            <a
              key={cert.name}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              title={cert.name}
              className="w-16 h-16 sm:w-16 sm:h-16 flex items-center justify-center hover:scale-110 transition-transform duration-200"
            >
              <img
                src={cert.src}
                alt={cert.name}
                className="w-full h-full object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
