import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';

export function ScratchReveal({ language }: { language: 'en' | 'bn' }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [scratchReady, setScratchReady] = useState(false);
  const pointsRef = useRef(0);
  const reduceMotion = useReducedMotion();
  const bn = language === 'bn';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * ratio));
    canvas.height = Math.max(1, Math.round(rect.height * ratio));
    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(ratio, ratio);
    const gradient = context.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, '#8f6bb0');
    gradient.addColorStop(.5, '#d7c5e5');
    gradient.addColorStop(1, '#6b4b8b');
    context.fillStyle = gradient;
    context.fillRect(0, 0, rect.width, rect.height);
    context.fillStyle = 'rgba(255,255,255,.78)';
    context.font = '600 12px system-ui';
    context.textAlign = 'center';
    context.fillText(bn ? 'ঘষে দেখো' : 'SCRATCH TO REVEAL', rect.width / 2, rect.height / 2 + 4);
    setScratchReady(true);
  }, [bn]);

  const eraseAt = (event: PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) {
      setRevealed(true);
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    context.globalCompositeOperation = 'destination-out';
    context.beginPath();
    context.arc(x, y, 24, 0, Math.PI * 2);
    context.fill();
    pointsRef.current += 1;
    if (pointsRef.current >= 28) setRevealed(true);
  };

  return (
    <section id="secret-surprise" className="story-section">
      <div className="section-heading">
        <span className="eyebrow"><Gift size={13} /> {bn ? 'একটি ছোট্ট গোপন উপহার' : 'A LITTLE SECRET GIFT'}</span>
        <h2>{bn ? 'একটু ঘষে দেখো' : 'There is a secret for you'}</h2>
        <p>{bn ? 'আঙুল দিয়ে কার্ডটা ঘষে ভেতরের বার্তাটা বের করো।' : 'Use your finger to scratch away the silver and reveal what is underneath.'}</p>
      </div>
      <div className="scratch-card">
        <div className="scratch-underlay">
          <Sparkles size={22} />
          <strong>{bn ? 'তুমি অনেক প্রিয়' : 'You make the world a little brighter.'}</strong>
          <span>{bn ? 'তোমার হাসিটা সবসময় এমনই থাকুক।' : 'Keep that lovely smile close.'}</span>
          <Heart size={20} fill="currentColor" />
        </div>
        {!revealed && (
          <canvas
            ref={canvasRef}
            className="scratch-foil"
            aria-label={bn ? 'গোপন বার্তা প্রকাশ করতে ঘষে দেখো' : 'Scratch the card to reveal a hidden message'}
            onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); eraseAt(event); }}
            onPointerMove={(event) => { if (event.buttons === 1 || event.pointerType === 'touch') eraseAt(event); }}
          />
        )}
        <AnimatePresence>
          {revealed && <motion.div className="scratch-confetti" initial={{ opacity: 0, scale: .85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : .45 }}><Sparkles size={22} /> {bn ? 'তোমার জন্য ভালোবাসা 💜' : 'A little love, just for you 💜'}</motion.div>}
        </AnimatePresence>
      </div>
      {!revealed && (
        <button type="button" className="subtle-action" onClick={() => setRevealed(true)}>{bn ? 'বার্তাটি প্রকাশ করো' : 'Reveal the message'}</button>
      )}
      <span className="sr-only" aria-live="polite">{revealed ? 'Hidden message revealed' : scratchReady ? 'Scratch card ready' : 'Preparing scratch card'}</span>
    </section>
  );
}
