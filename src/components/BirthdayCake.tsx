import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Cake, RotateCcw, Wind } from 'lucide-react';

const COUNT = 7;
const CONFETTI = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: `${(index * 19) % 100}%`,
  delay: (index % 8) * .07,
  color: ['#c5a3e2', '#f3d9ed', '#fff4df', '#a985c9', '#e9c8f1'][index % 5],
  rotate: (index % 2 ? 1 : -1) * (90 + index * 11)
}));

export function BirthdayCake({ language = 'en' }: { language?: 'en' | 'bn' }) {
  const bn = language === 'bn';
  const [lit, setLit] = useState<boolean[]>(() => Array(COUNT).fill(true));
  const [wishMade, setWishMade] = useState(false);
  const reduceMotion = useReducedMotion();
  const allOut = lit.every((value) => !value);

  const blowOne = (index: number) => {
    const next = lit.map((value, currentIndex) => currentIndex === index ? false : value);
    setLit(next);
    if (next.every((value) => !value)) setWishMade(true);
  };

  const reset = () => {
    setLit(Array(COUNT).fill(true));
    setWishMade(false);
  };

  return (
    <section id="cake" className="story-section cake-section">
      <div className="section-heading">
        <span className="eyebrow"><Cake size={13} /> {bn ? 'শুধু তোমার জন্য একটি ইচ্ছা' : 'A WISH JUST FOR YOU'}</span>
        <h2>{bn ? 'জন্মদিনের একটি ইচ্ছা করো' : 'Make a birthday wish'}</h2>
        <p>{bn ? 'চোখ বন্ধ করো, একটি ইচ্ছা করো, তারপর মোমবাতিগুলো নিভিয়ে দাও।' : 'Close your eyes, make a wish, then tap the candles to blow them out.'}</p>
      </div>
      <div className="cake-stage">
        <div className="cake-glow" aria-hidden="true" />
        <div className="candle-row">
          {lit.map((isLit, index) => (
            <button type="button" key={index} className={`birthday-candle ${isLit ? 'candle-lit' : 'candle-out'}`} onClick={() => blowOne(index)} aria-label={isLit ? (bn ? `মোমবাতি ${index + 1} নিভাও` : `Blow out candle ${index + 1}`) : (bn ? `মোমবাতি ${index + 1} নিভে গেছে` : `Candle ${index + 1} is out`)} disabled={!isLit}>
              {isLit && <span className="candle-flame" />}
              {!isLit && <span className="candle-smoke" />}
              <span className="candle-stick" />
            </button>
          ))}
        </div>
        <div className="cake-tier cake-tier-top"><span>{bn ? 'জন্য' : 'for'}</span><strong>Nishi</strong></div>
        <div className="cake-tier cake-tier-middle"><i /><i /><i /><i /><i /></div>
        <div className="cake-tier cake-tier-bottom"><span>{bn ? 'শুভ জন্মদিন' : 'HAPPY BIRTHDAY'}</span></div>
        <div className="cake-plate" />
        <AnimatePresence>
          {wishMade && (
            <div className="cake-confetti" aria-hidden="true">
              {CONFETTI.map((piece) => (
                <motion.span key={piece.id} initial={{ opacity: 1, y: -10, rotate: 0 }} animate={{ opacity: 0, y: 330, rotate: piece.rotate }} transition={{ duration: reduceMotion ? 0 : 2.1, delay: reduceMotion ? 0 : piece.delay }} style={{ left: piece.left, backgroundColor: piece.color }} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
      <div className="cake-actions">
        {!allOut && <button type="button" className="film-primary-button" onClick={() => { setLit(Array(COUNT).fill(false)); setWishMade(true); }}><Wind size={16} /> {bn ? 'সব মোমবাতি নিভিয়ে দাও' : 'Blow out all candles'}</button>}
        {allOut && <div className="wish-complete" role="status">{bn ? 'তোমার ইচ্ছা পূরণের পথে। 💜' : 'Your wish is on its way. 💜'}</div>}
        {allOut && <button type="button" className="subtle-action" onClick={reset}><RotateCcw size={14} /> {bn ? 'আবার জ্বালাও' : 'Light them again'}</button>}
      </div>
    </section>
  );
}
