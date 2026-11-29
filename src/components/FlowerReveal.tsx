import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Flower2, Heart } from 'lucide-react';

const PETALS = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: (index % 6) * 0.18,
  rotate: (index % 2 ? 1 : -1) * (35 + index * 7),
}));

function Tulip({ x, color, delay }: { x: number; color: string; delay: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 24, scale: 0.7 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay, duration: 0.75, type: 'spring' }}>
      <path d={`M${x} 250 C ${x - 3} 205, ${x + 5} 165, ${x} 112`} fill="none" stroke="#9bca9b" strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x} 205 Q ${x - 35} 178 ${x - 43} 194 Q ${x - 25} 220 ${x} 220`} fill="#77ad82" />
      <path d={`M${x} 225 Q ${x + 34} 188 ${x + 43} 205 Q ${x + 25} 231 ${x} 232`} fill="#8dc39a" />
      <path d={`M${x} 150 C ${x - 40} 132 ${x - 32} 92 ${x - 22} 78 C ${x - 8} 87 ${x - 5} 96 ${x} 105 C ${x + 5} 96 ${x + 8} 87 ${x + 22} 78 C ${x + 32} 92 ${x + 40} 132 ${x} 150 Z`} fill={color} />
      <path d={`M${x} 145 C ${x - 5} 125 ${x - 7} 102 ${x - 22} 78 C ${x - 32} 92 ${x - 40} 132 ${x} 150`} fill="rgba(255,255,255,.28)" />
    </motion.g>
  );
}

export function FlowerReveal() {
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section id="flowers" className="relative mx-auto max-w-4xl overflow-hidden px-5 py-16 text-center sm:py-24">
      <div className="rounded-[2rem] border border-violet-200/15 bg-gradient-to-b from-[#1d1230] to-[#100a1b] px-5 py-12 shadow-[0_24px_70px_rgba(0,0,0,.3)] sm:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[.28em] text-violet-200/65">One last little surprise</p>
        <h2 className="font-script mt-3 text-5xl text-white sm:text-6xl">Flowers for you</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-violet-100/65">A small bunch of tulips, just to make you smile.</p>
        {!revealed && (
          <button type="button" onClick={() => setRevealed(true)} className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#f5eaff] px-6 py-3 text-sm font-semibold text-[#45245f] transition hover:scale-105">
            <Flower2 className="h-4 w-4" /> Reveal the flowers
          </button>
        )}
        <AnimatePresence>
          {revealed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative mx-auto mt-5 max-w-[440px]">
              <svg viewBox="0 0 360 290" role="img" aria-label="A bouquet of purple, pink and white tulips" className="mx-auto w-full overflow-visible">
                <Tulip x={105} color="#b99be9" delay={reduceMotion ? 0 : 0.1} />
                <Tulip x={180} color="#f1b4d1" delay={reduceMotion ? 0 : 0.28} />
                <Tulip x={255} color="#f4edf9" delay={reduceMotion ? 0 : 0.46} />
                <path d="M110 246 Q180 276 250 246 L225 282 Q180 294 135 282 Z" fill="#9c78c9" />
                <path d="M112 248 Q180 268 248 248" fill="none" stroke="#e7d6ff" strokeWidth="3" />
                <path d="M180 269 L180 287 M180 278 Q154 266 148 280 Q165 290 180 284 Q195 290 212 280 Q206 266 180 278" fill="#f3d7ed" />
              </svg>
              {!reduceMotion && PETALS.map((petal) => (
                <motion.span key={petal.id} initial={{ opacity: 0, y: -10, rotate: 0 }} animate={{ opacity: [0, 0.9, 0], y: 230, rotate: petal.rotate, x: [0, 18, -14, 22] }} transition={{ duration: 5.2, delay: petal.delay, repeat: Infinity, ease: 'linear' }} style={{ left: petal.left }} className="pointer-events-none absolute top-0 h-3 w-2 rounded-full bg-fuchsia-200/80" />
              ))}
              <p className="mt-2 inline-flex items-center gap-2 text-sm text-violet-100/80"><Heart className="h-4 w-4 fill-current text-pink-300" /> I hope these make you smile.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
