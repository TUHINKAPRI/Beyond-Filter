
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const MouseFollower: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY, target } = e;
      const targetEl = target as HTMLElement;
      const isHovering = targetEl.closest('button, a, .expertise-card, .portfolio-item, input');
      
      // Main pointer - high responsive
      gsap.to(dotRef.current, {
        x: clientX,
        y: clientY,
        scale: isHovering ? 0 : 1,
        duration: 0.15,
        ease: 'power3.out'
      });

      // Secondary ring - slightly lagged for a "liquid" feel
      gsap.to(ringRef.current, {
        x: clientX,
        y: clientY,
        scale: isHovering ? 2 : 1,
        borderColor: isHovering ? 'rgba(0, 210, 255, 0.6)' : 'rgba(255, 255, 255, 0.2)',
        borderWidth: isHovering ? '1px' : '1.5px',
        // backgroundColor: isHovering ? 'rgba(0, 210, 255, 0.1)' : 'transparent',
        duration: 0.4,
        ease: 'power2.out'
      });

      // Background chromatic glow
      gsap.to(glowRef.current, {
        x: clientX,
        y: clientY,
        scale: isHovering ? 6 : 1,
        opacity: isHovering ? 0.3 : 0.1,
        backgroundColor: isHovering ? 'rgba(0, 210, 255, 0.2)' : 'rgba(99, 102, 241, 0.1)',
        duration: 0.8,
        ease: 'power3.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
        <div 
          ref={dotRef} 
          className="fixed w-2 h-2 bg-white rounded-full z-[10001] pointer-events-none -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#fff]"
          style={{ mixBlendMode: 'difference' }}
        />
        <div 
          ref={ringRef} 
          className="fixed w-10 h-10 border border-white/20 rounded-full z-[10000] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-transform backdrop-blur-[1px]"
        />
        <div 
          ref={glowRef} 
          className="fixed w-40 h-40 bg-blue-500/10 blur-[60px] rounded-full z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
        />
    </>
  );
};

export default MouseFollower;
