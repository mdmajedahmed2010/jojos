import React, { useRef, useState, useEffect } from 'react';
import { useInView, useSpring } from 'framer-motion';

export default function AnimatedCounter({ end, duration = 2, prefix = "", suffix = "", className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  const target = typeof end === 'number' ? end : parseFloat(end.toString().replace(/,/g, '')) || 0;

  const spring = useSpring(0, {
    stiffness: 60,
    damping: 20,
    duration: duration * 1000,
  });

  useEffect(() => {
    if (isInView) {
      spring.set(target);
    }
  }, [isInView, target, spring]);

  useEffect(() => {
    return spring.on('change', (latest) => {
      setCount(Math.floor(latest));
    });
  }, [spring]);

  return (
    <span ref={ref} className={className}>
      {prefix}{count.toLocaleString('en-US')}{suffix}
    </span>
  );
}
