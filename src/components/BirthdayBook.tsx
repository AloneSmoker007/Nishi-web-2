import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export function BirthdayBook({ language }: { language: 'en' | 'bn' }) {
  const [open, setOpen] = useState(false);
  const bn = language === 'bn';
  const title = bn ? 'তোমার জন্য কিছু কথা' : 'A few words for you';
  const note = bn
    ? 'নিশি, তোমার নতুন বছরটা ভরে উঠুক শান্তি, হাসি, সুন্দর মুহূর্ত আর তোমার পছন্দের গানে। নিজের মতোই উজ্জ্বল থেকো। আজকের দিনটা শুধু তোমার।'
    : 'Nishi, may this new chapter bring you calm days, loud laughter, beautiful little moments and all the music you love. Keep being wonderfully yourself. Today is yours.';

  return (
    <section id="birthday-book" className="story-section">
      <div className="section-heading">
        <span className="eyebrow">{bn ? 'শুধু তোমার জন্য ছোট্ট কিছু কথা' : 'A LITTLE THOUGHT, JUST FOR YOU'}</span>
        <h2>{bn ? 'জন্মদিনের শুভেচ্ছা' : 'Birthday wishes'}</h2>
        <p>{bn ? 'বইটা খুলে দেখো, ভেতরে তোমার জন্য একটি চিঠি আছে।' : 'There is a little note tucked inside this book.'}</p>
      </div>
      <div className="book-stage">
        <motion.button type="button" className={`birthday-book ${open ? 'is-open' : ''}`} onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? (bn ? 'বইটি বন্ধ করো' : 'Close birthday wishes book') : (bn ? 'জন্মদিনের বইটি খোলো' : 'Open birthday wishes book')} whileTap={{ scale: .985 }}>
          <span className="book-cover">
            <span className="book-cover-rule" />
            <Heart size={25} />
            <strong>{title}</strong>
            <small>{bn ? 'শুধু নিশির জন্য' : 'A keepsake for Nishi'}</small>
            <span className="book-cover-rule" />
            <span className="book-prompt">{open ? (bn ? 'বন্ধ করতে চাপ দাও' : 'Tap to close') : (bn ? 'খুলতে চাপ দাও' : 'Tap to open')}</span>
          </span>
          <span className="book-paper">
            <span className="book-paper-heading">{bn ? 'প্রিয় নিশি,' : 'Dear Nishi,'}</span>
            <span>{note}</span>
            <span className="book-sign">{bn ? 'ভালোবাসাসহ, তোমার বিলাল 💜' : 'With love, Your Bilal 💜'}</span>
          </span>
        </motion.button>
        <button type="button" className="subtle-action" onClick={() => setOpen((value) => !value)}>{open ? (bn ? 'বইটি বন্ধ করো' : 'Close the book') : (bn ? 'বইটি খুলে দেখো' : 'Tap to open the book')}</button>
      </div>
    </section>
  );
}
