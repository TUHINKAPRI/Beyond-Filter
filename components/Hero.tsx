import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Target, Camera, Zap, Radio, Sparkles } from "lucide-react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  maxRadius: number;
}

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const magneticElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ripples = useRef<Ripple[]>([]);
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // 1. GSAP Text Animations
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".hero-title-line span", {
        y: "100%",
        duration: 1.9,
        stagger: 0.1,
        ease: "power4.out",
      }).from(
        ".hero-meta",
        {
          opacity: 0,
          y: 20,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6"
      );

      gsap.to(".hero-title-line", {
        y: (i) => (i + 1) * 15,
        opacity: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    // 2. Canvas Water Effect
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cctx = canvas.getContext("2d");
    if (!cctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const animateRipples = () => {
      if (!cctx || !canvas) return;
      cctx.clearRect(0, 0, canvas.width, canvas.height);

      ripples.current = ripples.current.filter((ripple) => {
        ripple.radius += 1.5;
        ripple.alpha -= 0.004;

        if (ripple.alpha <= 0) return false;

        cctx.beginPath();
        cctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        cctx.strokeStyle = `rgba(0, 210, 255, ${ripple.alpha})`;
        cctx.lineWidth = 1;
        cctx.stroke();

        // Second subtle ring
        if (ripple.radius > 20) {
          cctx.beginPath();
          cctx.arc(ripple.x, ripple.y, ripple.radius - 20, 0, Math.PI * 2);
          cctx.strokeStyle = `rgba(0, 210, 255, ${ripple.alpha * 0.5})`;
          cctx.stroke();
        }

        return true;
      });

      requestAnimationFrame(animateRipples);
    };
    animateRipples();

    // 3. Global Mouse Interaction
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !spotlightRef.current) return;

      const { clientX, clientY } = e;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      // Add ripple if moved significantly
      const dist = Math.hypot(
        clientX - lastMousePos.current.x,
        clientY - lastMousePos.current.y
      );
      if (dist > 35) {
        ripples.current.push({
          x: clientX,
          y: clientY,
          radius: 0,
          alpha: 0.25,
          maxRadius: 200,
        });
        lastMousePos.current = { x: clientX, y: clientY };
      }

      gsap.to(spotlightRef.current, {
        x: x,
        y: y,
        duration: 1.2,
        ease: "power3.out",
      });

      magneticElementsRef.current.forEach((el, index) => {
        if (!el) return;
        const factor = (index + 1) * 20;
        gsap.to(el, {
          x: (clientX - rect.width / 2) / factor,
          y: (clientY - rect.height / 2) / factor,
          rotate: (clientX - rect.width / 2) / (factor * 3),
          duration: 1.2,
          ease: "power2.out",
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const techTags = [
    {
      icon: Target,
      label: "POSITIONING",
      top: "25%",
      left: "10%",
      color: "text-blue-400",
    },
    {
      icon: Camera,
      label: "CINEMATIC",
      top: "60%",
      left: "12%",
      color: "text-violet-400",
    },
    {
      icon: Zap,
      label: "IMPACT",
      top: "20%",
      right: "10%",
      color: "text-cyan-400",
    },
    {
      icon: Radio,
      label: "LEGACY",
      top: "65%",
      right: "12%",
      color: "text-emerald-400",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen  flex flex-col items-center justify-center bg- text-center px-6 overflow-hidden"
    >
      <video
        className="absolute top-0 left-0 h-full w-full object-cover"
        src={"/bg-video-2.mp4"}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      {/* Water Ripple Canvas Overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-60"
        style={{ mixBlendMode: "screen" }}
      />

      {/* Magnetic Floating Tags */}
      {techTags.map((tag, i) => (
        <div
          key={i}
          ref={(el) => (magneticElementsRef.current[i] = el)}
          className="absolute pointer-events-none hidden lg:flex flex-col items-center space-y-3 z-10"
          style={{ top: tag.top, left: tag.left, right: tag.right }}
        >
          <div
            className={`w-12 h-12 rounded-xl border border-white/5 bg-white/[0.01] flex items-center justify-center backdrop-blur-2xl ${tag.color} shadow-xl shadow-black/20`}
          >
            <tag.icon size={18} />
          </div>
          <span className="text-[8px] font-bold tracking-[0.5em] text-white/20 bg-white/5 px-3 py-1.5 border border-white/5 rounded-md uppercase backdrop-blur-xl">
            {tag.label}
          </span>
        </div>
      ))}

      {/* Hero Spotlight Glow */}
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-gradient-to-br from-cyan-600/10 via-blue-600/5 to-transparent blur-[120px] md:blur-[150px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-screen z-0"
      />

      <div ref={contentRef} className="z-20 w-full max-w-5xl mt-8">
        <div className="hero-meta mb-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="inline-block group"
          >
            <span className="text-white/40 font-bold uppercase tracking-[0.4em] md:tracking-[0.5em] text-[8px] md:text-[9px] bg-white/[0.02] px-6 py-3 border border-white/10 rounded-full backdrop-blur-3xl flex items-center">
              <Sparkles
                size={10}
                className="text-cyan-400 mr-3 animate-pulse"
              />
              BUILD FOR THE LONG RUN
            </span>
          </motion.div>
        </div>

        <h1 className="text-4xl md:text-7xl lg:text-[6.5rem] font-bold font-syne leading-[1.1] md:leading-[1] tracking-tighter mb-10">
          <div className="hero-title-line overflow-hidden block">
            <span className="inline-block text-white">STORIES THAT</span>
          </div>
          <div className="hero-title-line overflow-hidden block">
            <span className="inline-block text-gradient  text-gradient-glow">
              {" "}
              DON'T JUST SELL.
            </span>
          </div>
          <div className="hero-title-line overflow-hidden block">
            <span className="inline-block text-outline-glow">THEY STAY.</span>
          </div>
        </h1>

        <div className="hero-meta max-w-2xl mx-auto px-4">
          <p className="text-slate-400 text-base font-light leading-relaxed">
            Beyond Filter Media is a storytelling studio building long-term
            brand narratives for founders, brands, and select creators shaping
            the future.
            {/* <span className="text-white font-medium">elite studio</span>{" "}
            crafting narratives for brands that refuse to be{" "}
            <span className="text-gradient font-bold italic">forgotten</span>. */}
          </p>
        </div>
      </div>

      <div className="absolute bottom-12 w-full px-6 md:px-12 flex items-center justify-between opacity-30 text-[8px] md:text-[9px] font-bold uppercase tracking-[0.4em] z-20">
        <div className="hidden md:flex items-center space-x-4">
          <div className="w-12 h-[1px] bg-gradient-to-r from-cyan-500 to-transparent" />
          <span className="text-cyan-400">BFM_NYC_001</span>
        </div>

        <div className="flex flex-col items-center">
          <span className="mb-3 opacity-40">SCROLL</span>
          <div className="p-2 border border-cyan-500/20 rounded-full">
            <ArrowDown size={12} className="animate-bounce text-cyan-400" />
          </div>
        </div>

        <div className="hidden md:block">GLOBAL OPERATIONS © 2024</div>
      </div>
    </section>
  );
};

export default Hero;
