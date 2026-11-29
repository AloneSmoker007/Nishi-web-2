import { useEffect, useState } from 'react';
import { Heart, PenLine } from 'lucide-react';

const MESSAGES = {
  en: 'Nishi, I hope this little surprise brings a smile to your face. May this year bring you gentle days, big laughs, beautiful music and moments you will want to keep forever. Keep being kind, curious and wonderfully yourself. You deserve so many good things.',
  bn: 'নিশি, আশা করি এই ছোট্ট চমকটা তোমার মুখে হাসি ফোটাবে। তোমার নতুন বছরটা ভরে উঠুক শান্তির দিন, অনেক হাসি, সুন্দর গান আর মনে রাখার মতো মুহূর্তে। নিজের মতো সুন্দর থেকো—তোমার জন্য অনেক ভালো কিছু অপেক্ষা করুক।'
};

export function PersonalLetter({ language = 'en' }: { language?: 'en' | 'bn' }) {
  const [started, setStarted] = useState(false);
  const [visibleText, setVisibleText] = useState('');
  const message = MESSAGES[language];

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleText(message);
      return;
    }
    let index = 0;
    setVisibleText('');
    const timer = window.setInterval(() => {
      index += 2;
      setVisibleText(message.slice(0, index));
      if (index >= message.length) window.clearInterval(timer);
    }, 28);
    return () => window.clearInterval(timer);
  }, [started, message]);

  return (
    <section id="letter" className="letter-section story-section">
      <div className="letter-paper">
        <div className="letter-heading"><PenLine size={15} /> {language === 'bn' ? 'তোমার জন্য একটি চিঠি' : 'A LETTER FOR YOU'}</div>
        <h2>{language === 'bn' ? 'প্রিয় নিশি,' : 'Dear Nishi,'}</h2>
        <p className="letter-copy" aria-live="polite">
          {started ? visibleText : (language === 'bn' ? 'কিছু কথা তোমাকে বলতে চাই…' : 'There are a few things I wanted to say…')}
          {started && visibleText.length < message.length && <span className="letter-cursor" />}
        </p>
        {!started && (
          <button type="button" className="letter-open-button" onClick={() => setStarted(true)}>
            <Heart size={15} /> {language === 'bn' ? 'চিঠিটা পড়ো' : 'Read my letter'}
          </button>
        )}
        {started && visibleText.length >= message.length && (
          <p className="letter-signature">With love, Your Bilal 💜</p>
        )}
        <span className="letter-seal" aria-hidden="true">N</span>
      </div>
    </section>
  );
}
