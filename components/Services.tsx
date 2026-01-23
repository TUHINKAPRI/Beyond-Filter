import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Target,
  ShieldCheck,
  Video,
  Palette,
  MessageSquare,
  Layers,
  Sparkles,
} from "lucide-react";

const services = [
  {
    id: "01",
    title: "Brand Narrative & Positioning",
    icon: Target,
    color: "from-blue-600/40",
    glowColor: "rgba(0, 210, 255, 0.12)",
    description:
      "We define the core story behind your brand — your message, voice, and long-term narrative direction.",
    details: "This becomes the foundation for everything you communicate.",
  },
  {
    id: "02",
    title: "Founder & Personal Brand ",
    icon: ShieldCheck,
    color: "from-violet-600/40",
    glowColor: "rgba(157, 80, 187, 0.12)",
    description:
      "We work closely with founders and select creators to design narrative-led personal brands built on clarity, authority, and trust.",
    details: "Not influencer content. A point of view.",
  },
  {
    id: "03",
    title: "Short-Form Video Storytelling",
    icon: Video,
    color: "from-cyan-600/40",
    glowColor: "rgba(6, 182, 212, 0.12)",
    description:
      "From concept and scripting to shooting direction and final edits — we create high-recall short-form videos designed to be remembered, not scrolled past.",
    details:
      "Visuals that stick in the subconscious. We produce cinematic shorts that move beyond the scroll into culture.",
  },
  {
    id: "04",
    title: "Visual Identity & Brand Design",
    icon: Palette,
    color: "from-emerald-600/40",
    glowColor: "rgba(16, 185, 129, 0.12)",
    description:
      "We design calm, high-taste visual systems — logos, highlights, covers, presentations, pitch decks, and brand assets that align with your story.",
    details:
      "Aesthetic consistency that breeds trust. Our designs are built to feel timeless, even in a fast-moving digital world.",
  },
  {
    id: "05",
    title: "Social & Narrative ",
    icon: MessageSquare,
    color: "from-rose-600/40",
    glowColor: "rgba(244, 63, 94, 0.12)",
    description:
      "We oversee your content ecosystem — creative direction, storytelling consistency, and narrative flow — so your brand shows up with intent, not noise.",
    details:
      "Intentional presence over noise. We manage the output so every piece of content compounds into your brand legacy.",
  },
  {
    id: "06",
    title: "Long-Term Storytelling IPs",
    icon: Layers,
    color: "from-amber-600/40",
    glowColor: "rgba(245, 158, 11, 0.12)",
    description:
      "We help brands and founders build original storytelling IPs — series, campaigns, and narrative formats that grow into long-term brand assets. ",
    details:
      "Owned media that creates recurring value. We architect content formats that your audience looks forward to.",
  },
];

const ServiceCard: React.FC<{ item: (typeof services)[0] }> = ({ item }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);

    if (cardRef.current) {
      cardRef.current.style.setProperty("--c-mx", `${mouseX}px`);
      cardRef.current.style.setProperty("--c-my", `${mouseY}px`);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="expertise-card group relative h-[480px] bg-white/[0.01] border border-white/5 overflow-hidden transition-all duration-700 hover:border-white/20 backdrop-blur-xl rounded-[2rem]"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at var(--c-mx) var(--c-my), ${item.glowColor}, transparent 40%)`,
        }}
      />

      <div
        className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${item.color} to-transparent blur-[80px] opacity-10 group-hover:opacity-30 transition-all duration-1000`}
      />

      <div
        className="relative z-10 h-full p-5 flex flex-col justify-between"
        style={{ transform: "translateZ(50px)" }}
      >
        <div>
          <div className="flex justify-between items-start mb-12">
            <div className="w-16 h-16 bg-white/[0.02] border border-white/5 flex items-center justify-center rounded-2xl group-hover:bg-white group-hover:text-black transition-all duration-700 shadow-xl">
              <item.icon size={24} />
            </div>
            <span className="font-syne font-black text-white/[0.02] text-5xl group-hover:text-white/[0.08] transition-colors">
              {item.id}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold font-syne mb-6 tracking-tight leading-none group-hover:text-gradient transition-all">
            {item.title}
          </h3>

          <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6 group-hover:text-white transition-colors">
            {item.description.slice(0, 100)}
            {item.description.length > 100 ? "..." : ""}
          </p>
        </div>

        <div>
          <div className="overflow-hidden h-0 group-hover:h-20 transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100 mb-6">
            <p className="text-slate-500 text-xs leading-relaxed italic border-t border-white/5 pt-6">
              {item.details}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="h-[1px] bg-gradient-to-r from-cyan-500 to-transparent w-0 group-hover:w-20 transition-all duration-1000" />
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AnimatedText: React.FC<{
  text: string;
  className?: string;
  delay?: number;
}> = ({ text, className, delay = 0 }) => (
  <div className="overflow-hidden inline-block">
    <motion.span
      initial={{ y: "100%" }}
      whileInView={{ y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
      className={`inline-block ${className}`}
    >
      {text}
    </motion.span>
  </div>
);

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(parallaxBgRef.current, {
        xPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="relative  overflow-hidden  pt-20 section-padding mesh-bg"
      >
        {/* <div
          ref={parallaxBgRef}
          className="absolute top-1/4 left-0 w-[200vw] pointer-events-none opacity-[0.02] z-0 select-none"
        >
          <span className="text-[25vw] font-syne font-black text-outline-glow uppercase leading-none block">
            CULTURE • IMPACT • LEGACY • CULTURE •
          </span>
        </div> */}

        <section id="worldview" className="relative  z-10 ">
          <div className="max-w-6xl mx-auto  px-4 md:px-0">
            <div className="mb-12">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-cyan-400 font-bold uppercase tracking-[0.6em] text-[9px] block mb-6 italic"
              >
                THE WORLDVIEW
              </motion.span>
              <div className="space-y-4 ">
                <h2 className="text-4xl  font-syne font-bold  leading-[1] tracking-tighter">
                  <AnimatedText text="The internet is full of content." />
                  <AnimatedText
                    text=" Very little of it becomes culture."
                    delay={0.1}
                  />{" "}
                  <br />
                  {/* <AnimatedText text="NOISE." delay={0.1} /> */}
                </h2>
                {/* <h2 className="text-5xl md:text-7xl lg:text-8xl font-syne font-bold leading-[1] tracking-tighter text-gradient italic">
                <AnimatedText text="WE ARE RECALL." delay={0.2} />
              </h2> */}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-10 text-slate-400 text-xl md:text-2xl font-light leading-snug">
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.4 }}
                >
                  Viral cycles last <span className="text-white">seconds</span>.
                </motion.p>
                <div className="h-[1px] w-full bg-gradient-to-r from-cyan-500/20 to-transparent" />
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.6 }}
                >
                  Narratives last{" "}
                  <span className="text-gradient font-bold">forever</span>.
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative p-12 glass-panel rounded-[2rem] group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 blur-[80px]" />
                <h3 className="text-white font-syne font-bold text-3xl uppercase tracking-tighter mb-8 leading-none">
                  Move beyond the scroll.
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  Beyond Filter bridge the gap between{" "}
                  <span className="text-cyan-400">attention</span> and{" "}
                  <span className="text-violet-400">authority</span>.
                </p>
                <div className="pt-8 border-t border-white/5 flex items-center space-x-3">
                  <Sparkles size={16} className="text-cyan-400" />
                  <p className="text-white font-bold text-xl uppercase tracking-tighter">
                    Stories that compound.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      <section id="services" className="relative section-padding pt-0 mb-10 mt-20 z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-12">
            <div className="max-w-3x  w-full">
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-cyan-400 font-bold uppercase tracking-[0.6em] text-[9px] block mb-8 italic"
              >
                capablities
              </motion.span>
              <h2 className="text-4xl flex  gap-2  font-bold font-syne tracking-tighter leading-[0.95]">
                <AnimatedText text="WHAT WE" /> <br />
                <span className="text-outline-glow bg-transparent ">
                  <AnimatedText text="ARCHITECT" delay={0.1} />
                </span>
                .
              </h2>
            </div>
            {/* <div className="max-w-xs pb-4">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-slate-500 text-[10px] uppercase tracking-[0.4em] font-bold leading-loose border-l-2 border-cyan-500/20 pl-6"
              >
                Precision engineering for brand legacy and cultural resonance.
              </motion.p>
            </div> */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((item, idx) => (
              <ServiceCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
