import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import MouseFollower from "./components/MouseFollower";
import AIChatAssistant from "./components/AIChatAssistant";
import Footer from "./components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "https://esm.sh/gsap@^3.14.2/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const aurora1Ref = useRef<HTMLDivElement>(null);
  const aurora2Ref = useRef<HTMLDivElement>(null);
  const aurora3Ref = useRef<HTMLDivElement>(null);
  const aurora4Ref = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2500);

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const { clientX, clientY } = e;
      bgRef.current.style.setProperty("--mouse-x", `${clientX}px`);
      bgRef.current.style.setProperty("--mouse-y", `${clientY}px`);
    };

    window.addEventListener("mousemove", handleGlobalMouseMove);

    if (isLoaded) {
      gsap.to(aurora1Ref.current, {
        x: "+=150",
        y: "+=100",
        scale: 1.2,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(aurora2Ref.current, {
        x: "-=200",
        y: "+=150",
        scale: 1.3,
        duration: 25,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });
      gsap.to(aurora3Ref.current, {
        x: "+=100",
        y: "-=120",
        scale: 1.1,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 5,
      });
      gsap.to(aurora4Ref.current, {
        x: "-=120",
        y: "-=80",
        scale: 1.4,
        duration: 22,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 8,
      });
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleGlobalMouseMove);
    };
  }, [isLoaded]);

  if (!isLoaded) {
    return (
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="loader"
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#050505] flex items-center justify-center z-[9999]"
          >
            <div className="flex flex-col items-center">
              <div className="text-white font-syne text-5xl md:text-6xl font-extrabold tracking-tighter mb-8 overflow-hidden relative">
                <motion.span
                  initial={{ y: "100%", skewY: 10 }}
                  animate={{ y: 0, skewY: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent"
                >
                  BEYOND_FILTER
                </motion.span>
              </div>
              <div className="w-48 md:w-64 h-[1px] bg-white/5 relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-blue-500 to-violet-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <div
      ref={bgRef}
      className="relative min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-x-hidden"
    >
      <MouseFollower />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Services />
        <Portfolio />
        {/* <AIChatAssistant /> */}
      </main>

      <Footer />

      {/* Dynamic Background System */}
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#050505]">
        {/* Animated Aurora Blobs */}
        <div
          ref={aurora1Ref}
          className="absolute top-[0%] left-[0%] w-[100vw] h-[100vw] bg-blue-600/10 blur-[140px] rounded-full mix-blend-screen opacity-60"
        ></div>
        <div
          ref={aurora2Ref}
          className="absolute top-[20%] right-[-10%] w-[90vw] h-[90vw] bg-violet-600/10 blur-[180px] rounded-full mix-blend-screen opacity-50"
        ></div>
        <div
          ref={aurora3Ref}
          className="absolute bottom-[-10%] left-[20%] w-[80vw] h-[80vw] bg-cyan-600/10 blur-[150px] rounded-full mix-blend-screen opacity-40"
        ></div>
        <div
          ref={aurora4Ref}
          className="absolute bottom-[30%] right-[10%] w-[70vw] h-[70vw] bg-indigo-600/5 blur-[120px] rounded-full mix-blend-screen opacity-30"
        ></div>

        {/* Dual-Layer Interactive Hexagonal Border Grid */}
        {/* Layer 1: Subtle Static Grid */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='104' viewBox='0 0 60 104'%3E%3Cpath d='M30 0l30 17.32v34.64L30 69.28 0 51.96V17.32L30 0z' fill='none' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 104px",
          }}
        />

        {/* Layer 2: Interactive High-Detail Diagonal Hex Grid */}
        <div
          className="absolute inset-0 opacity-40 transition-opacity duration-1000"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='173.2' viewBox='0 0 100 173.2'%3E%3Cpath d='M50 0l50 28.867v57.735L50 115.47 0 86.602V28.867L50 0zM50 173.2l50-28.867v-57.735L50 57.735 0 86.602v57.735l50 28.867z' fill='none' stroke='%233b82f6' stroke-width='0.75'/%3E%3C/svg%3E")`,
            backgroundSize: "100px 173.2px",
            WebkitMaskImage: `radial-gradient(circle 400px at var(--mouse-x) var(--mouse-y), black 0%, transparent 80%)`,
            maskImage: `radial-gradient(circle 400px at var(--mouse-x) var(--mouse-y), black 0%, transparent 80%)`,
            transform: "rotate(15deg) scale(1.2)",
          }}
        />

        {/* Diagonal Scanline Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #fff 0px, #fff 1px, transparent 1px, transparent 10px)`,
          }}
        ></div>

        {/* Film Grain / Noise */}
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>
    </div>
  );
};

export default App;
