import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

type Stage = 'welcome' | 'countdown' | 'ready' | 'opening';

export function CinematicOpening({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState<Stage>('welcome');
  const [seconds, setSeconds] = useState(6);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (stage !== 'countdown') return;
    if (reduceMotion) {
      setStage('ready');
      return;
    }
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setStage('ready');
          return 0;
        }
        return current - 1;
      });
    }, 900);
    return () => window.clearInterval(timer);
  }, [stage, reduceMotion]);

  const begin = () => {
    setSeconds(6);
    setStage(reduceMotion ? 'ready' : 'countdown');
  };

  const openCurtains = () => {
    setStage('opening');
    window.setTimeout(onComplete, reduceMotion ? 30 : 1350);
  };

  return (
    <section className="cinema-screen" role="dialog" aria-modal="true" aria-label="A birthday film for Nishi">
      <div className="cinema-grain" aria-hidden="true" />
      <div className="cinema-spotlight" aria-hidden="true" />
      <div className="cinema-stage">
        <motion.p className="cinema-kicker" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          A LITTLE FILM, MADE WITH LOVE
        </motion.p>
        <AnimatePresence mode="wait">
          {stage === 'welcome' && (
            <motion.div key="welcome" className="cinema-copy" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96, y: -16 }} transition={{ duration: .7 }}>
              <div className="cinema-frame">
                <span className="cinema-frame-top">A SPECIAL DAY</span>
                <h1>For Nishi,</h1>
                <p>one little surprise, one lovely memory at a time.</p>
                <span className="cinema-frame-bottom">PRESS PLAY WHEN YOU ARE READY</span>
              </div>
              <button type="button" className="cinema-primary" onClick={begin}>
                <Play size={16} fill="currentColor" /> Tap to begin
              </button>
            </motion.div>
          )}
          {stage === 'countdown' && (
            <motion.div key="countdown" className="cinema-countdown" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.15 }} transition={{ duration: .5 }}>
              <span className="cinema-count-label">THE SURPRISE BEGINS IN</span>
              <strong aria-live="polite">{String(seconds).padStart(2, '0')}</strong>
              <p>Take a little breath. Your moment is almost here.</p>
              <button type="button" className="cinema-text-button" onClick={() => setStage('ready')}>Skip countdown</button>
            </motion.div>
          )}
          {stage === 'ready' && (
            <motion.div key="ready" className="cinema-ready" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: .55 }}>
              <Sparkles size={24} />
              <h1>The moment is yours.</h1>
              <p>Let the little story unfold.</p>
              <button type="button" className="cinema-primary" onClick={openCurtains}>
                Open the curtains <ArrowRight size={16} />
              </button>
            </motion.div>
          )}
          {stage === 'opening' && (
            <motion.div key="opening" className="cinema-ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="cinema-kicker">HERE WE GO</p>
              <h1>Happy Birthday, Nishi.</h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <motion.div className="velvet-curtain velvet-left" aria-hidden="true" animate={stage === 'opening' ? { x: '-105%' } : { x: '0%' }} transition={{ duration: reduceMotion ? .01 : 1.2, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div className="velvet-curtain velvet-right" aria-hidden="true" animate={stage === 'opening' ? { x: '105%' } : { x: '0%' }} transition={{ duration: reduceMotion ? .01 : 1.2, ease: [0.76, 0, 0.24, 1] }} />
      <div className="cinema-curtain-rope" aria-hidden="true" />
      <div className="cinema-signature">WITH LOVE, YOUR BILAL 💜</div>
    </section>
  );
}
