import { useEffect, useState } from 'react';
import { Delete, Heart, Lock } from 'lucide-react';

type Mood = 'idle' | 'thinking' | 'sad' | 'crying' | 'happy';
const CORRECT_PIN = '20062008';

const STICKERS: Record<Mood, { src: string; alt: string; badge: string }> = {
  idle: { src: 'assets/stickers/bubu-dudu-hug.gif', alt: 'Bubu and Dudu hugging', badge: '💜' },
  thinking: { src: 'assets/stickers/bubu-dudu-thinking.gif', alt: 'Bubu and Dudu thinking', badge: '💭' },
  sad: { src: 'assets/stickers/dudu-sad.gif', alt: 'Dudu looking sad', badge: '🥺' },
  crying: { src: 'assets/stickers/bubu-dudu-cry.gif', alt: 'Bubu and Dudu crying', badge: '💧' },
  happy: { src: 'assets/stickers/bubu-dudu-hug.gif', alt: 'Bubu and Dudu celebrating', badge: '🎉' },
};

export function PinLock({ onUnlock }: { onUnlock: () => void }) {
  const [entered, setEntered] = useState('');
  const [mood, setMood] = useState<Mood>('idle');
  const [wrongCount, setWrongCount] = useState(0);
  const [status, setStatus] = useState('A little keepsake code for this surprise.');
  const [shaking, setShaking] = useState(false);
  const sticker = STICKERS[mood];

  const handleDigit = (digit: string) => {
    if (entered.length >= 8 || mood === 'happy') return;
    const next = entered + digit;
    setEntered(next);
    setMood('thinking');
    setStatus('One number at a time…');
    if (next.length !== 8) return;
    if (next === CORRECT_PIN) {
      setMood('happy');
      setStatus('Welcome, Nishi. Your surprise is ready 💜');
      window.setTimeout(onUnlock, 650);
      return;
    }
    const attempt = wrongCount + 1;
    setWrongCount(attempt);
    setMood(attempt > 1 ? 'crying' : 'sad');
    setStatus(attempt > 1 ? 'Bubu & Dudu are trying again with you 🥺' : 'Almost! Try once more 💜');
    setShaking(true);
    window.setTimeout(() => { setShaking(false); setEntered(''); }, 520);
  };

  const backspace = () => {
    if (!entered.length || mood === 'happy') return;
    const next = entered.slice(0, -1);
    setEntered(next);
    setMood(next ? 'thinking' : 'idle');
  };

  const clear = () => {
    setEntered('');
    setMood('idle');
    setStatus('Take your time.');
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (/^[0-9]$/.test(event.key)) handleDigit(event.key);
      else if (event.key === 'Backspace') backspace();
      else if (event.key === 'Escape') clear();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section id="pin-lock" role="dialog" aria-modal="true" aria-label="Nishi's keepsake entry" className="film-pin-overlay">
      <div className={`film-pin-card ${shaking ? 'animate-shake' : ''}`}>
        <div className="film-pin-sticker"><img src={sticker.src} alt={sticker.alt} /><span>{sticker.badge}</span></div>
        <p className="eyebrow">A LITTLE KEEPSAKE</p>
        <h1>Just for Nishi</h1>
        <p className="film-pin-status" aria-live="polite">{status}</p>
        <div className="film-pin-dots" aria-label={`${entered.length} of 8 digits entered`}>
          {Array.from({ length: 8 }).map((_, index) => <span key={index} className={index < entered.length ? 'filled' : ''} />)}
        </div>
        <div className="film-keypad" role="group" aria-label="Keepsake keypad">
          {['1','2','3','4','5','6','7','8','9'].map((digit) => <button type="button" key={digit} onClick={() => handleDigit(digit)} disabled={mood === 'happy'}>{digit}</button>)}
          <button type="button" onClick={clear} className="pin-helper">Clear</button>
          <button type="button" onClick={() => handleDigit('0')} disabled={mood === 'happy'}>0</button>
          <button type="button" onClick={backspace} className="pin-helper" aria-label="Delete last digit"><Delete size={18} /></button>
        </div>
        <p className="film-pin-foot"><Lock size={12} /> A little birthday moment, not a security lock.</p>
        <p className="film-pin-sign">With love, Your Bilal 💜</p>
      </div>
    </section>
  );
}
