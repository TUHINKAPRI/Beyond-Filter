import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const items = [
  {
    title: "The Sovereign Founder",
    category: "Personal Brand Architecture",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Legacy Lifestyle",
    category: "Visual Narrative",
    image:
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Urban Escape",
    category: "Short Film Series",
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Minimalist Authority",
    category: "Visual Identity",
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200",
  },
];

const Portfolio: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".portfolio-item").forEach((item: any) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
          },
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // bg-[#030303]

  return (
    <section id="work" ref={sectionRef} className="section-padding bg-[radial-gradient(circle_at_top,_#0b1020,_#050505)] ">
      <div className="  mx-auto mb-10">
        <span className="text-cyan-400 font-bold uppercase tracking-[0.5em] text-[9px] block mb-6 italic">
          Selected Works
        </span>
        <span className="text-4xl font-bold font-syne tracking-tighter leading-tight">
          BUILT FOR RECALL,{" "}
          <span className="text-outline italic">NOT VANITY</span>.
        </span>
        <p className="mt-8 text-slate-500 max-w-xl text-base md:text-lg leading-relaxed">
          We’ve partnered with founders, brands, and creators across luxury
          travel, lifestyle, personal branding, and digital businesses — helping
          them transition from content creation to brand creation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-20">
        {items.map((item, idx) => (
          <div key={idx} className="portfolio-item group cursor-pointer">
            <div className="relative overflow-hidden aspect-[16/10] bg-neutral-900 rounded-2xl overflow-hidden border border-white/5">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 scale-[1] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>

            <div className="mt-8 flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold font-syne mb-2 tracking-tight group-hover:text-cyan-400 transition-colors uppercase">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-[9px] font-bold uppercase tracking-[0.3em]">
                  {item.category}
                </p>
              </div>
              <span className="text-white/5 font-syne font-black text-4xl italic group-hover:text-white/10 transition-colors">
                0{idx + 1}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-32 text-center">
        <button className="inline-flex items-center space-x-6 text-white/30 hover:text-white transition-all group">
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">
            Browse Archives
          </span>
          <div className="w-10 h-[1px] bg-white/10 group-hover:w-16 group-hover:bg-cyan-400 transition-all duration-500"></div>
        </button>
      </div>
    </section>
  );
};

export default Portfolio;
