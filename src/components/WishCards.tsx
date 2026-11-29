import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Heart, Sparkles } from 'lucide-react';

const WISHES = [
  { en: 'A year full of reasons to smile', bn: 'হাসির কারণ ভরা একটি বছর' },
  { en: 'Beautiful songs and unforgettable days', bn: 'সুন্দর গান আর মনে রাখার মতো দিন' },
  { en: 'Peace for your heart and courage for your dreams', bn: 'মনে শান্তি, স্বপ্ন পূরণের সাহস' },
  { en: 'Little surprises when you least expect them', bn: 'অপ্রত্যাশিত ছোট ছোট আনন্দ' },
];

export function WishCards({ language }: { language: 'en' | 'bn' }) {
  const [selected, setSelected] = useState<number[]>([]);
  const bn = language === 'bn';
  const toggle = (index: number) => setSelected((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  return (
    <section id="wishes" className="story-section wishes-section">
      <div className="section-heading">
        <span className="eyebrow"><Sparkles size={13} /> {bn ? 'তোমার জন্য চারটি শুভকামনা' : 'FOUR LITTLE WISHES'}</span>
        <h2>{bn ? 'তোমার জন্য আমার শুভকামনা' : 'Things I wish for you'}</h2>
        <p>{bn ? 'প্রতিটি কার্ডে একটি ছোট্ট শুভকামনা আছে।' : 'Tap a card to keep its wish close.'}</p>
      </div>
      <div className="wish-grid">
        {WISHES.map((wish, index) => {
          const active = selected.includes(index);
          return (
            <motion.button type="button" key={wish.en} className={`wish-card ${active ? 'wish-card-selected' : ''}`} onClick={() => toggle(index)} whileTap={{ scale: .97 }} aria-pressed={active}>
              <span className="wish-number">0{index + 1}</span>
              <span className="wish-heart">{active ? <Check size={17} /> : <Heart size={17} />}</span>
              <strong>{bn ? wish.bn : wish.en}</strong>
              <small>{active ? (bn ? 'মনে রাখলাম' : 'Saved in your wishes') : (bn ? 'ছুঁয়ে দেখো' : 'Tap to keep')}</small>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
