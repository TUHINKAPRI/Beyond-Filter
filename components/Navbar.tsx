// import React,{useEffect} from "react";
// import { motion } from "framer-motion";
// import gsap from "gsap";

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  ArrowRight,
  Menu,
  X,
  Instagram,
  Linkedin,
  Mail,
  BookOpen,
  Sparkles,
  ChevronDown,
  PlayCircle,
  ShieldCheck,
  Zap,
  Layers,
  Palette,
  Circle,
  ExternalLink,
  Target,
  Eye,
} from "lucide-react";
// const Navbar: React.FC = () => {
//   const handleScroll = (
//     e: React.MouseEvent<HTMLAnchorElement>,
//     target: string
//   ) => {
//     e.preventDefault();
//     const element = document.querySelector(target);
//     if (element) {
//       gsap.to(window, {
//         duration: 1.5,
//         scrollTo: { y: element, autoKill: true },
//         ease: "power4.inOut",
//       });
//     }
//   };

//   const scrollToTop = () => {
//     gsap.to(window, {
//       duration: 1.5,
//       scrollTo: { y: 0, autoKill: true },
//       ease: "power4.inOut",
//     });
//   };

//   return (
//     <motion.nav
//       initial={{ y: -20, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 1, ease: "circOut" }}
//       className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-6 md:py-8 pointer-events-none"
//     >
//       <div className="absolute inset-0 bg-black/10 backdrop-blur-md -z-10 h-24 md:h-32 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"></div>

//       {/* Logo with Hover Effects */}
//       <motion.div
//         onClick={scrollToTop}
//         whileHover={{ scale: 1.02 }}
//         className="font-syne text-lg md:text-xl font-extrabold tracking-tighter pointer-events-auto cursor-pointer flex items-center space-x-3 group relative"
//       >
//         {/* Pulsing Status Dot */}
//         <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse group-hover:bg-cyan-400 group-hover:shadow-[0_0_12px_#22d3ee] transition-all duration-500"></div>

//         <div className="relative">
//           {/* Default State */}
//           <span className="group-hover:opacity-0 transition-opacity duration-500 inline-block">
//             BEYOND<span className="text-blue-500">_</span>FILTER
//           </span>

//           {/* Shimmer/Gradient State */}
//           <motion.span
//             className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-white via-cyan-400 to-white bg-[length:200%_auto] bg-clip-text text-transparent whitespace-nowrap"
//             animate={{ backgroundPosition: ["0% center", "200% center"] }}
//             transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
//           >
//             BEYOND_FILTER
//           </motion.span>
//         </div>
//       </motion.div>

//       <div className="hidden lg:flex items-center space-x-12 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 pointer-events-auto">
//         <a
//           href="#worldview"
//           onClick={(e) => handleScroll(e, "#worldview")}
//           className="hover:text-white hover:text-cyan-400 transition-colors duration-300"
//         >
//           HOME
//         </a>
//         <a
//           href="#services"
//           onClick={(e) => handleScroll(e, "#services")}
//           className="hover:text-white hover:text-cyan-400 transition-colors duration-300"
//         >
//           ABOUT
//         </a>
//         {/* <a href="#work" onClick={(e) => handleScroll(e, '#work')} className="hover:text-white hover:text-cyan-400 transition-colors duration-300">Recall</a>
//         <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="hover:text-white hover:text-cyan-400 transition-colors duration-300">Inquiry</a> */}
//       </div>

//       <div className="pointer-events-auto">
//         <button className="px-4 md:px-6 py-2 border border-white/10 text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all duration-500">
//           Studio
//         </button>
//       </div>
//     </motion.nav>
//   );
// };

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-1000 ${scrolled ? "bg-slate-950/40 backdrop-blur-3xl py-4 border-b border-white/5" : "bg-transparent py-10"}`}
    >
      <div className="max mx-auto px-8 md:px-16 flex justify-between items-center">
        <motion.div
          // onClick={scrollToTop}
          whileHover={{ scale: 1.02 }}
          className="font-syne text-lg md:text-xl font-extrabold tracking-tighter pointer-events-auto cursor-pointer flex items-center space-x-3 group relative"
        >
          {/* Pulsing Status Dot */}
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse group-hover:bg-cyan-400 group-hover:shadow-[0_0_12px_#22d3ee] transition-all duration-500"></div>

          <div className="relative">
            {/* Default State */}
            <span className="group-hover:opacity-0 transition-opacity duration-500 inline-block">
              BEYOND<span className="text-blue-500">_</span>FILTER
            </span>

            {/* Shimmer/Gradient State */}
            <motion.span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-white via-cyan-400 to-white bg-[length:200%_auto] bg-clip-text text-transparent whitespace-nowrap"
              animate={{ backgroundPosition: ["0% center", "200% center"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            >
              BEYOND_FILTER
            </motion.span>
          </div>
        </motion.div>
        <div className="hidden lg:flex items-center space-x-12 text-[10px] font-bold tracking-[0.4em] uppercase opacity-50">
          <a
            href="#worldview"
            className="hover:opacity-100 hover:text-sky-400 transition-all premium-border py-2"
          >
            Home
          </a>
          <a
            href="#build"
            className="hover:opacity-100 hover:text-sky-400 transition-all premium-border py-2"
          >
            About
          </a>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#engine"
            className="flex items-center space-x-3 text-white bg-sky-500/10 border border-sky-500/30 px-8 py-3 rounded-full hover:bg-sky-500/20 transition-all shadow-[0_0_20px_rgba(56,189,248,0.1)]"
          >
            <Sparkles className="w-3 h-3 text-sky-400" />
            <span> Studio</span>
          </motion.a>
        </div>

        <button
          className="lg:hidden p-3 rounded-2xl glass-morphism"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 w-full h-screen bg-slate-950 z-[100] p-12 flex flex-col justify-center items-center text-center space-y-16"
          >
            <button
              className="absolute top-10 right-10 p-4"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-10 h-10" />
            </button>
            {["Home", "About", "Studio"].map((label, i) => (
              <motion.a
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                key={label}
                href={`#${label.toLowerCase().split(" ")[0]}`}
                onClick={() => setIsOpen(false)}
                className="text-6xl md:text-8xl font-serif italic hover:text-sky-400 transition-all font-black"
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
