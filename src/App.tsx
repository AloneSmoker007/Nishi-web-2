import { useEffect, useRef, useState } from 'react';
import { Heart, Languages, Music2 } from 'lucide-react';
import { CinematicOpening } from './components/CinematicOpening';
import { PinLock } from './components/PinLock';
import { BirthdayBook } from './components/BirthdayBook';
import { StoryChapter } from './components/StoryChapter';
import { MemoryGallery } from './components/MemoryGallery';
import { ScratchReveal } from './components/ScratchReveal';
import { WishCards } from './components/WishCards';
import { BirthdayCake } from './components/BirthdayCake';
import { SimpleMusicPlayer } from './components/SimpleMusicPlayer';
import { PersonalLetter } from './components/PersonalLetter';
import { FlowerReveal } from './components/FlowerReveal';
import { FireworkMoment } from './components/FireworkMoment';
import { TRACKS } from './data/universe';

type Language = 'en' | 'bn';

export function App() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('nishi_v2_unlocked') === '1');
  const [cinemaDone, setCinemaDone] = useState(() => sessionStorage.getItem('nishi_v2_unlocked') === '1');
  const [language, setLanguage] = useState<Language>('en');
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = TRACKS[trackIndex];
  const bn = language === 'bn';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = track.src;
    audio.load();
    if (isPlaying) audio.play().catch(() => setIsPlaying(false));
  }, [trackIndex]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const changeTrack = (direction: -1 | 1) => {
    setTrackIndex((current) => (current + direction + TRACKS.length) % TRACKS.length);
  };

  const seek = (ratio: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  };

  return (
    <div className="film-app">
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={() => changeTrack(1)}
      />

      {!unlocked && !cinemaDone && (
        <CinematicOpening onComplete={() => setCinemaDone(true)} />
      )}

      {!unlocked && cinemaDone && (
        <PinLock
          onUnlock={() => {
            sessionStorage.setItem('nishi_v2_unlocked', '1');
            setUnlocked(true);
          }}
        />
      )}

      <main className={`film-main ${unlocked ? 'film-main-ready' : 'film-main-locked'}`} aria-hidden={!unlocked} inert={!unlocked}>
        <header className="film-header">
          <a className="film-wordmark" href="#home" aria-label="Nishi's birthday surprise home">nishi <span>♥</span></a>
          <button type="button" className="language-toggle" onClick={() => setLanguage((current) => current === 'en' ? 'bn' : 'en')} aria-label={bn ? 'Switch to English' : 'বাংলায় দেখুন'}>
            <Languages size={15} /> {bn ? 'English' : 'বাংলা'}
          </button>
        </header>

        <section id="home" className="film-hero">
          <div className="hero-light hero-light-left" aria-hidden="true" />
          <div className="hero-light hero-light-right" aria-hidden="true" />
          <div className="hero-topline"><span /> THE DAY IS ALL YOURS <span /></div>
          <p className="hero-pretitle">{bn ? 'একটু ভালোবাসা, শুধু তোমার জন্য' : 'A LITTLE LOVE, JUST FOR YOU'}</p>
          <h1>{bn ? 'শুভ জন্মদিন, নিশি' : <>Happy Birthday,<br /><em>Nishi.</em></>}</h1>
          <p className="hero-description">{bn ? 'আজকের দিনটা তোমার মতোই সুন্দর হোক।' : 'May your day feel as lovely, bright and special as you are.'}</p>
          <FireworkMoment language={language} />
          <a className="hero-scroll" href="#birthday-book"><span>{bn ? 'তোমার চমক শুরু হোক' : 'LET THE SURPRISE BEGIN'}</span><i /></a>
          <div className="hero-bottom-mark">20 · 06 <span>✦</span> A DAY TO REMEMBER</div>
        </section>

        <div className="film-divider" aria-hidden="true"><span /><Heart size={14} /><span /></div>

        <BirthdayBook language={language} />
        <StoryChapter language={language} />
        <MemoryGallery language={language} />
        <ScratchReveal language={language} />
        <WishCards language={language} />
        <BirthdayCake language={language} />
        <SimpleMusicPlayer
          track={track}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          language={language}
          onTogglePlay={togglePlay}
          onPrevious={() => changeTrack(-1)}
          onNext={() => changeTrack(1)}
          onSeek={seek}
        />
        <PersonalLetter language={language} />
        <FlowerReveal language={language} />

        <footer className="film-footer">
          <span className="footer-heart">♥</span>
          <p>{bn ? 'তোমার জন্যই তৈরি করা এই ছোট্ট স্মৃতি।' : 'A little keepsake, made just for you.'}</p>
          <strong>With love, Your Bilal 💜</strong>
        </footer>
      </main>
    </div>
  );
}

export default App;
