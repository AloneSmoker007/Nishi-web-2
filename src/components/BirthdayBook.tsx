import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Heart, X } from 'lucide-react';

export function BirthdayBook({ language }: { language: 'en' | 'bn' }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const title = language === 'bn' ? 'তোমার জন্য কিছু কথা' : 'A few words for you';
  const note = language === 'bn'
    ? 'নিশি, তোমার নতুন বছরটা ভরে উঠুক শান্তি, হাসি, সুন্দর মুহূর্ত আর তোমার পছন্দের গানে। নিজের মতোই উজ্জ্বল থেকো। আজকের দিনটা শুধু তোমার।'
    : 'Nishi, may this new chapter bring you calm days, loud laughter, beautiful little moments and all the music you love. Keep being wonderfully yourself. Today is yours.';
  return (
    <section id="birthday-book" className="story-section">
      <div className="section-heading">
        <span className="eyebrow">A LITTLE THOUGHT, JUST FOR YOU</span>
        <h2>Birthday wishes</h2>
        <p>{language === 'bn' ? 'পাতাটা খুলে দেখো, ভেতরে তোমার জন্য কিছু কথা আছে।' : 'There is a little note tucked inside this book.'}</p>
      </div>
      <div className="book-stage">
        <motion.button type="button" className={`birthday-book ${open ? 'is-open' : ''}`} onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close birthday wishes book' : 'Open birthday wishes book'} whileTap={{ scale: .985 }}>
          <span className="book-cover">
            <span className="book-cover-rule" />
            <Heart size={25} />
            <strong>{title}</strong>
            <small>{language === 'bn' ? 'শুধু তোমার জন্য' : 'A keepsake for Nishi'}</small>
            <span className="book-cover-rule" />
            <span className="book-prompt">{open ? 'Tap to close' : 'Tap to open'}</span>
          </span>
          <span className="book-paper">
            <span className="book-paper-heading">Dear Nishi,</span>
            <span>{note}</span>
            <span className="book-sign">With love, Your Bilal 💜</span>
          </span>
        </motion.button>
        <button type="button" className="subtle-action" onClick={() => setOpen((value) => !value)}>{open ? (language === 'bn' ? 'বন্ধ করো' : 'Close the book') : (language === 'bn' ? 'পাতা খুলে দেখো' : 'Tap to open the book')}</button>
      </div>
    </section>
  );
}
