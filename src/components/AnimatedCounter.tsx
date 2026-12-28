'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  icon?: React.ReactNode;
  /** Set false for values that shouldn't count up, e.g. a year. */
  animate?: boolean;
  /** 'grouped' = 10,000 ; 'plain' = 2020 (no thousands separator). */
  format?: 'grouped' | 'plain';
}

export default function AnimatedCounter({
  end,
  suffix = '',
  prefix = '',
  duration = 2,
  label,
  icon,
  animate = true,
  format = 'grouped',
}: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '200px' });
  const prefersReduced = useReducedMotion();
  const shouldCount = animate && !prefersReduced;
  // Must match the server's first render, which can't know the motion preference.
  const [count, setCount] = useState(animate ? 0 : end);

  useEffect(() => {
    if (!shouldCount) {
      setCount(end);
      return;
    }
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration, shouldCount]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="text-center group"
    >
      {icon && (
        <div className="flex justify-center mb-3 text-secondary-500 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
      )}
      <div className="text-4xl md:text-5xl font-bold font-heading text-white mb-2">
        {prefix}{format === 'plain' ? String(count) : count.toLocaleString('en-IN')}{suffix}
      </div>
      <div className="text-sm md:text-base text-white/70 font-medium uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  );
}
