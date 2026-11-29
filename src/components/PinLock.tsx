import { useCallback, useEffect, useRef, useState } from 'react';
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

  // Keep input authoritative between rapid physical taps and React renders.
  const enteredRef = useRef('');
  const moodRef = useRef<Mood>('idle');
  const wrongCountRef = useRef(0);
  const completedRef = useRef(false);
  const resetTimerRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<number | null>(null);
  const sticker = STICKERS[mood];

  const syncEntry = useCallback((value: string) => {
    enteredRef.current = value;
    setEntered(value);
  }, []);

  const syncMood = useCallback((value: Mood) => {
    moodRef.current = value;
    setMood(value);
  }, []);

  const clear = useCallback(() => {
    if (completedRef.current) return;
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    syncEntry('');
    syncMood('idle');
    setShaking(false);
    setStatus('Take your time.');
  }, [syncEntry, syncMood]);

  const handleDigit = useCallback((digit: string) => {
    if (!/^[0-9]$/.test(digit) || completedRef.current || moodRef.current === 'happy') return;
    if (enteredRef.current.length >= 8) return;

    const next = enteredRef.current + digit;
    syncEntry(next);
    syncMood('thinking');
    setStatus('One number at a time…');

    if (next.length !== 8) return;

    if (next === CORRECT_PIN) {
      completedRef.current = true;
      syncMood('happy');
      setStatus('Welcome, Nishi. Your surprise is ready 💜');
      unlockTimerRef.current = window.setTimeout(onUnlock, 650);
      return;
    }

    wrongCountRef.current += 1;
    setWrongCount(wrongCountRef.current);
    const attemptMood: Mood = wrongCountRef.current > 1 ? 'crying' : 'sad';
    syncMood(attemptMood);
    setStatus(attemptMood === 'crying'
      ? 'Bubu & Dudu are trying again with you 🥺'
      : 'Almost! Try once more 💜');
    setShaking(true);
    resetTimerRef.current = window.setTimeout(() => {
      syncEntry('');
      setShaking(false);
      syncMood('idle');
    }, 520);
  }, [onUnlock, syncEntry, syncMood]);

  const backspace = useCallback(() => {
    if (completedRef.current || !enteredRef.current.length) return;
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    const next = enteredRef.current.slice(0, -1);
    syncEntry(next);
    syncMood(next ? 'thinking' : 'idle');
  }, [syncEntry, syncMood]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLElement && ['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;
      if (/^[0-9]$/.test(event.key)) handleDigit(event.key);
      else if (event.key === 'Backspace') backspace();
      else if (event.key === 'Escape') clear();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigit, backspace, clear]);

  useEffect(() => () => {
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    if (unlockTimerRef.current !== null) window.clearTimeout(unlockTimerRef.current);
  }, []);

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
          {['1','2','3','4','5','6','7','8','9'].map((digit) => <button type="button" key={digit} onClick={() => handleDigit(digit)} disabled={completedRef.current}>{digit}</button>)}
          <button type="button" onClick={clear} className="pin-helper" disabled={completedRef.current}>Clear</button>
          <button type="button" onClick={() => handleDigit('0')} disabled={completedRef.current}>0</button>
          <button type="button" onClick={backspace} className="pin-helper" aria-label="Delete last digit" disabled={completedRef.current}><Delete size={18} /></button>
        </div>
        <p className="film-pin-foot"><Lock size={12} /> A little birthday moment, not a security lock.</p>
        <p className="film-pin-sign">With love, Your Bilal 💜</p>
      </div>
    </section>
  );
}
