import { motion } from 'framer-motion';
import { Film, Heart } from 'lucide-react';

export function StoryChapter({ language }: { language: 'en' | 'bn' }) {
  const bn = language === 'bn';
  return (
    <section id="our-chapter" className="chapter-section">
      <motion.div className="chapter-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}>
        <div className="chapter-art" aria-hidden="true">
          <span className="chapter-art-label">CHAPTER 01</span>
          <div className="chapter-art-orbit"><Heart size={30} /></div>
          <span className="chapter-art-caption">A day worth celebrating</span>
        </div>
        <div className="chapter-copy">
          <span className="eyebrow"><Film size={13} /> {bn ? 'একটি সুন্দর অধ্যায়' : 'A LITTLE CHAPTER'}</span>
          <h2>{bn ? 'প্রতিটি সুন্দর গল্পে নতুন আলো আসে।' : 'Some moments deserve their own little film.'}</h2>
          <p>{bn
            ? 'আজকের দিনটা তোমার জন্য—নতুন স্বপ্ন, প্রিয় গান, মিষ্টি হাসি আর অসংখ্য ভালো মুহূর্তে ভরে উঠুক তোমার আগামী দিনগুলো।'
            : 'A birthday is a fresh page: room for new dreams, favourite songs, kind people and small moments that turn into happy memories. May this next page be a beautiful one.'}</p>
          <span className="chapter-mark">N · 20</span>
        </div>
      </motion.div>
    </section>
  );
}
