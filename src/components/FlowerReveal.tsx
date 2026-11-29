import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Flower2, Heart } from 'lucide-react';

const PETALS = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: (index % 9) * .13,
  duration: 4.2 + (index % 4) * .35,
  rotate: (index % 2 ? 1 : -1) * (28 + index * 8)
}));

function Tulip({ x, color, delay }: { x: number; color: string; delay: number }) {
  return (
    <motion.g initial={{ opacity: 0, y: 24, scale: .7 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay, duration: .8, type: 'spring' }}>
      <path d={`M${x} 250 C ${x - 3} 205, ${x + 5} 165, ${x} 112`} fill="none" stroke="#739b82" strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x} 205 Q ${x - 35} 178 ${x - 43} 194 Q ${x - 25} 220 ${x} 220`} fill="#719b7f" />
      <path d={`M${x} 225 Q ${x + 34} 188 ${x + 43} 205 Q ${x + 25} 231 ${x} 232`} fill="#8eb69a" />
      <path d={`M${x} 150 C ${x - 40} 132 ${x - 32} 92 ${x - 22} 78 C ${x - 8} 87 ${x - 5} 96 ${x} 105 C ${x + 5} 96 ${x + 8} 87 ${x + 22} 78 C ${x + 32} 92 ${x + 40} 132 ${x} 150 Z`} fill={color} />
      <path d={`M${x} 145 C ${x - 5} 125 ${x - 7} 102 ${x - 22} 78 C ${x - 32} 92 ${x - 40} 132 ${x} 150`} fill="rgba(255,255,255,.28)" />
    </motion.g>
  );
}

export function FlowerReveal({ language = 'en' }: { language?: 'en' | 'bn' }) {
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();
  const bn = language === 'bn';
  return (
    <section id="flowers" className="story-section flower-finale">
      <div className="section-heading">
        <span className="eyebrow">{bn ? 'শেষের ছোট্ট চমক' : 'ONE LAST LITTLE SURPRISE'}</span>
        <h2>{bn ? 'তোমার জন্য ফুল।' : 'Flowers, just for you.'}</h2>
        <p>{bn ? 'দিনের শেষে তোমার জন্য একগুচ্ছ টিউলিপ।' : 'A little bunch of tulips to end your day with a smile.'}</p>
      </div>
      <div className="flower-stage">
        {!revealed && <button type="button" className="flower-reveal-button" onClick={() => setRevealed(true)}><Flower2 size={17} /> {bn ? 'ফুলগুলো খুলে দেখো' : 'Open your flowers'}</button>}
        <AnimatePresence>
          {revealed && (
            <motion.div className="flower-bouquet" initial={{ opacity: 0, scale: .82, y: 25 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : .8, ease: 'easeOut' }}>
              <svg viewBox="0 0 360 290" role="img" aria-label={bn ? 'ল্যাভেন্ডার, গোলাপি ও সাদা টিউলিপের তোড়া' : 'A bouquet of lavender, blush and ivory tulips'}>
                <Tulip x={105} color="#ad8bd0" delay={reduceMotion ? 0 : .1} />
                <Tulip x={180} color="#e8a9c4" delay={reduceMotion ? 0 : .28} />
                <Tulip x={255} color="#f1e9ec" delay={reduceMotion ? 0 : .46} />
                <path d="M110 246 Q180 276 250 246 L225 282 Q180 294 135 282 Z" fill="#80629d" />
                <path d="M112 248 Q180 268 248 248" fill="none" stroke="#e7d6ff" strokeWidth="3" />
                <path d="M180 269 L180 287 M180 278 Q154 266 148 280 Q165 290 180 284 Q195 290 212 280 Q206 266 180 278" fill="#e7c4dc" />
              </svg>
              {!reduceMotion && PETALS.map((petal) => <motion.span key={petal.id} className="falling-petal" style={{ left: petal.left }} initial={{ opacity: 0, y: -15, rotate: 0 }} animate={{ opacity: [0, .85, 0], y: 280, rotate: petal.rotate, x: [0, 16, -12, 20] }} transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: 'linear' }} />)}
              <p><Heart size={15} fill="currentColor" /> {bn ? 'আশা করি ফুলগুলো তোমাকে হাসাবে।' : 'I hope these make you smile.'}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
