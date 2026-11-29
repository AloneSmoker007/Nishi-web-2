import { useEffect, useState } from 'react';
import { Heart, PenLine } from 'lucide-react';

const MESSAGE = 'Nishi, I hope this little surprise brings a smile to your face. Keep being exactly who you are — kind, bright, and wonderfully you. May the year ahead bring you peace, laughter, good music, and moments worth remembering. No big words are needed; I just wanted to make something thoughtful for you.';

export function PersonalLetter() {
  const [started, setStarted] = useState(false);
  const [visibleText, setVisibleText] = useState('');

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleText(MESSAGE);
      return;
    }
    let index = 0;
    const timer = window.setInterval(() => {
      index += 2;
      setVisibleText(MESSAGE.slice(0, index));
      if (index >= MESSAGE.length) window.clearInterval(timer);
    }, 32);
    return () => window.clearInterval(timer);
  }, [started]);

  return (
    <section id="letter" className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <div className="rounded-[2rem] border border-violet-200/20 bg-[#f8f4ff] p-7 text-[#30203e] shadow-[0_24px_70px_rgba(0,0,0,.28)] sm:p-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.22em] text-violet-700">
          <PenLine className="h-4 w-4" /> A note for you
        </div>
        <h2 className="font-script mt-4 text-5xl text-[#4c2671] sm:text-6xl">Dear Nishi,</h2>
        <p className="mt-6 min-h-36 whitespace-pre-line text-sm leading-8 text-[#493d54] sm:text-base" aria-live="polite">
          {started ? visibleText : 'There are a few things I wanted to say…'}
          {started && visibleText.length < MESSAGE.length && <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-violet-700" />}
        </p>
        {!started && (
          <button type="button" onClick={() => setStarted(true)} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#512d75] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#68418c]">
            <Heart className="h-4 w-4" /> Read my letter
          </button>
        )}
        {started && visibleText.length >= MESSAGE.length && (
          <p className="mt-8 font-script text-3xl text-[#512d75]">With love, Your Bilal 💜</p>
        )}
      </div>
    </section>
  );
}
