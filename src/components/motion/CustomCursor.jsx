import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 400, damping: 28 });
  const cursorY = useSpring(-100, { stiffness: 400, damping: 28 });

  const auraX = useSpring(-100, { stiffness: 120, damping: 20 });
  const auraY = useSpring(-100, { stiffness: 120, damping: 20 });

  useEffect(() => {
    // Only activate cursor aura on non-touch desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      auraX.set(e.clientX);
      auraY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, auraX, auraY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Dynamic Gold Spotlight Aura */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-50 w-72 h-72 rounded-full -mt-36 -ml-36 bg-radial from-amber-400/10 via-amber-500/5 to-transparent blur-2xl hidden md:block"
        style={{
          x: auraX,
          y: auraY,
        }}
      />
      {/* Precision Micro Dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-50 w-3 h-3 rounded-full -mt-1.5 -ml-1.5 bg-amber-600/80 border border-amber-300 shadow-[0_0_10px_rgba(217,119,6,0.6)] hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
    </>
  );
}
