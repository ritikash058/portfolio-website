"use client";

import { useEffect, useRef, useState } from "react";

interface SkillBarProps {
  label: string;
  level?: number; // 0-100
  duration?: number; // ms for both bar + counter
  delay?: number; // ms before this bar starts, to stagger a list
}

/** Animated skill bar. */
export default function SkillBar({
  label,
  level = 85,
  duration = 1400,
  delay = 0,
}: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  // Trigger animation when in view
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Animate the counter number
  useEffect(() => {
    if (!visible) return;
    let raf: number;
    let start: number | null = null;

    const tick = (now: number) => {
      start ??= now + delay;
      const progress = Math.min(Math.max(0, now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.round(eased * level));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, level, duration, delay]);

  return (
    <div ref={ref}>
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-xs font-semibold text-indigo-600 tabular-nums">
          {count}%
        </span>
      </div>
      <div className="h-2 bg-indigo-100/70 rounded-full overflow-hidden">
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-[width] ease-out overflow-hidden"
          style={{
            width: visible ? `${level}%` : "0%",
            transitionDuration: `${duration}ms`,
            transitionDelay: `${delay}ms`,
          }}
        >
          {/* moving shine */}
          <span
            aria-hidden
            className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-[skillShine_2.8s_ease-in-out_infinite] motion-reduce:hidden"
            style={{ animationDelay: `${delay + duration}ms` }}
          />
        </div>
      </div>
    </div>
  );
}
