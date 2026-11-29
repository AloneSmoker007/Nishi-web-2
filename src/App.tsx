import { useEffect, useRef, useState } from 'react';
import { Heart, Music2 } from 'lucide-react';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { PinLock } from './components/PinLock';
import { MemoryGallery } from './components/MemoryGallery';
import { SimpleMusicPlayer } from './components/SimpleMusicPlayer';
import { PersonalLetter } from './components/PersonalLetter';
import { FlowerReveal } from './components/FlowerReveal';
import { TRACKS } from './data/universe';

export function App() {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem('nishi_v2_unlocked') === '1');
  const [envelopeDone, setEnvelopeDone] = useState(
    () => sessionStorage.getItem('nishi_v2_unlocked') === '1' || sessionStorage.getItem('nishi_v2_envelope') === '1'
  );
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = TRACKS[trackIndex];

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
    <div className="min-h-screen overflow-x-clip bg-[#0b0714] text-white">
      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={() => changeTrack(1)}
      />

      {!envelopeDone && (
        <EnvelopeIntro
          onOpen={() => {
            sessionStorage.setItem('nishi_v2_envelope', '1');
            setEnvelopeDone(true);
          }}
        />
      )}

      {envelopeDone && !unlocked && (
        <PinLock
          onUnlock={() => {
            sessionStorage.setItem('nishi_v2_unlocked', '1');
            setUnlocked(true);
          }}
        />
      )}

      <main>
        <section id="home" className="relative flex min-h-[76svh] items-center justify-center overflow-hidden px-5 py-24 text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(124,58,237,.24),transparent_58%),linear-gradient(145deg,#10091e,#0b0714_65%)]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b0714] to-transparent" />
          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.34em] text-violet-200/80">A little something, just for you</p>
            <h1 className="font-script text-6xl leading-tight text-white sm:text-8xl">Nishi, this is for you.</h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-violet-100/75 sm:text-base">
              A few favourite moments, music, and words from the heart.
            </p>
            <a href="#music" className="mt-8 inline-flex items-center gap-2 rounded-full border border-violet-200/35 bg-violet-300/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-300/20">
              <Music2 className="h-4 w-4" /> Begin
            </a>
          </div>
        </section>

        <div className="mx-auto flex max-w-5xl items-center justify-center gap-3 px-5 pb-2 text-violet-200/65">
          <span className="h-px w-12 bg-violet-300/25" />
          <Heart className="h-3.5 w-3.5" />
          <span className="h-px w-12 bg-violet-300/25" />
        </div>

        <SimpleMusicPlayer
          track={track}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onTogglePlay={togglePlay}
          onPrevious={() => changeTrack(-1)}
          onNext={() => changeTrack(1)}
          onSeek={seek}
        />

        <MemoryGallery />
        <PersonalLetter />
        <FlowerReveal />

        <footer className="px-5 pb-10 pt-4 text-center text-xs text-violet-200/55">
          Made with love, just for Nishi 💜
        </footer>
      </main>
    </div>
  );
}

export default App;
