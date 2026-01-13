
import React from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const Navbar: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      gsap.to(window, {
        duration: 1.5,
        scrollTo: { y: element, autoKill: true },
        ease: "power4.inOut"
      });
    }
  };

  const scrollToTop = () => {
    gsap.to(window, {
      duration: 1.5,
      scrollTo: { y: 0, autoKill: true },
      ease: "power4.inOut"
    });
  };

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: 'circOut' }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-6 md:py-8 pointer-events-none"
    >
      <div className="absolute inset-0 bg-black/10 backdrop-blur-md -z-10 h-24 md:h-32 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"></div>

      {/* Logo with Hover Effects */}
      <motion.div 
        onClick={scrollToTop}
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
      
      <div className="hidden lg:flex items-center space-x-12 text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 pointer-events-auto">
        <a href="#worldview" onClick={(e) => handleScroll(e, '#worldview')} className="hover:text-white hover:text-cyan-400 transition-colors duration-300">Worldview</a>
        <a href="#services" onClick={(e) => handleScroll(e, '#services')} className="hover:text-white hover:text-cyan-400 transition-colors duration-300">Expertise</a>
        <a href="#work" onClick={(e) => handleScroll(e, '#work')} className="hover:text-white hover:text-cyan-400 transition-colors duration-300">Recall</a>
        <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="hover:text-white hover:text-cyan-400 transition-colors duration-300">Inquiry</a>
      </div>

      <div className="pointer-events-auto">
        <button className="px-4 md:px-6 py-2 border border-white/10 text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all duration-500">
          Studio
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
