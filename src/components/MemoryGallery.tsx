import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { MEMORIES } from '../data/memories';

export function MemoryGallery({ language = 'en' }: { language?: 'en' | 'bn' }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const photos = MEMORIES;
  const bn = language === 'bn';
  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback((direction: 1 | -1) => {
    setOpenIndex((current) => current === null || photos.length < 2 ? current : (current + direction + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : photos[openIndex];

  return (
    <section id="memories" className="story-section memory-section">
      <div className="section-heading">
        <span className="eyebrow"><Images size={13} /> {bn ? 'ছোট্ট কিছু মুহূর্ত' : 'LITTLE MOMENTS'}</span>
        <h2>{bn ? 'কিছু প্রিয় মুহূর্ত' : 'A few favourite frames'}</h2>
        <p>{bn ? 'কিছু মুহূর্ত নিজের মতো করে মনে রাখার মতো। তোমার পাঠানো আরও ছবি এখানে যোগ করা যাবে।' : 'Some moments deserve a place of their own. More personal photos can be added when you send them.'}</p>
      </div>
      <div className="memory-film">
        {photos.map((photo, index) => (
          <motion.button key={photo.id} type="button" className="memory-frame" onClick={() => setOpenIndex(index)} whileHover={{ y: -5 }} whileTap={{ scale: .98 }}>
            <img src={photo.src} alt={photo.title} loading="lazy" style={{ objectPosition: photo.position ?? 'center' }} />
            <span className="memory-frame-shade" />
            <span className="memory-frame-label"><small>{bn ? `ফ্রেম ০${index + 1}` : `FRAME 0${index + 1}`}</small><strong>{photo.title}</strong><em>{photo.caption}</em></span>
          </motion.button>
        ))}
        <div className="memory-placeholder">
          <span>+</span>
          <strong>{bn ? 'তোমার পরের স্মৃতি' : 'Your next memory'}</strong>
          <small>{bn ? 'তোমার পাঠানো ছবির অপেক্ষায়' : 'Waiting for a photo from you'}</small>
        </div>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div className="memory-lightbox" role="dialog" aria-modal="true" aria-label={active.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" className="lightbox-close" aria-label={bn ? 'ছবি বন্ধ করো' : 'Close photo'} onClick={close}><X size={20} /></button>
            {photos.length > 1 && <button type="button" className="lightbox-prev" aria-label={bn ? 'আগের ছবি' : 'Previous photo'} onClick={() => step(-1)}><ChevronLeft /></button>}
            <figure>
              <img src={active.src} alt={active.title} />
              <figcaption><strong>{active.title}</strong><span>{active.caption}</span></figcaption>
            </figure>
            {photos.length > 1 && <button type="button" className="lightbox-next" aria-label={bn ? 'পরের ছবি' : 'Next photo'} onClick={() => step(1)}><ChevronRight /></button>}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
