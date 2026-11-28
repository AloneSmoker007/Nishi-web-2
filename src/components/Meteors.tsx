import { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Shooting-star meteors — pure CSS animation on randomized dots with gradient tails.
 * Technique inspired by MagicUI `meteors.tsx`. Hidden entirely for reduced motion.
 */
export default function Meteors({ count = 15 }: { count?: number }) {
  const reduced = useReducedMotion();
  const meteors = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 3}s`,
        duration: `${2 + Math.random() * 6}s`,
      })),
    [count],
  );
  if (reduced) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {meteors.map((m, i) => (
        <span
          key={i}
          style={{ left: m.left, animationDelay: m.delay, animationDuration: m.duration }}
          className="animate-meteor absolute top-[-5%] size-[3px] rounded-full bg-violet-200 shadow-[0_0_0_1px_rgba(255,255,255,.15)]"
        >
          <span className="absolute top-1/2 h-px w-24 -translate-y-1/2 bg-gradient-to-r from-violet-300 to-transparent" />
        </span>
      ))}
    </div>
  );
}
