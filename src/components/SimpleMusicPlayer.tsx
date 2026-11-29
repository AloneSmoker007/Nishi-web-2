import { Pause, Play, SkipBack, SkipForward, Music2 } from 'lucide-react';
import type { Track } from '../data/universe';

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return minutes + ':' + String(remainder).padStart(2, '0');
}

interface Props {
  track: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSeek: (ratio: number) => void;
}

export function SimpleMusicPlayer({ track, isPlaying, currentTime, duration, onTogglePlay, onPrevious, onNext, onSeek }: Props) {
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section id="music" className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <div className="rounded-[2rem] border border-violet-200/15 bg-gradient-to-br from-[#211334] to-[#120b1d] p-6 shadow-[0_24px_70px_rgba(0,0,0,.35)] sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[.24em] text-violet-200/75">
          <Music2 className="h-4 w-4" /> A little music
        </div>
        <div className="mt-5 flex items-center gap-4">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-300 to-fuchsia-400 text-[#261337] shadow-lg">
            <Music2 className="h-7 w-7" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display truncate text-xl font-semibold text-white">{track.title}</h2>
            <p className="mt-1 truncate text-xs text-violet-100/60">{track.subtitle}</p>
          </div>
          <span className="text-xl" aria-hidden="true">{track.emoji}</span>
        </div>
        <input
          aria-label="Music progress"
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(event) => onSeek(Number(event.target.value) / 100)}
          className="mt-7 w-full accent-violet-300"
        />
        <div className="-mt-1 flex justify-between text-[10px] tabular-nums text-violet-100/55">
          <span>{formatTime(currentTime)}</span><span>{formatTime(duration)}</span>
        </div>
        <div className="mt-5 flex items-center justify-center gap-7">
          <button type="button" onClick={onPrevious} aria-label="Previous track" className="rounded-full p-2 text-violet-100/80 transition hover:bg-white/10"><SkipBack className="h-5 w-5" /></button>
          <button type="button" onClick={onTogglePlay} aria-label={isPlaying ? 'Pause music' : 'Play music'} className="grid h-14 w-14 place-items-center rounded-full bg-white text-[#28123d] shadow-[0_8px_30px_rgba(216,180,254,.22)] transition hover:scale-105">
            {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="ml-1 h-6 w-6 fill-current" />}
          </button>
          <button type="button" onClick={onNext} aria-label="Next track" className="rounded-full p-2 text-violet-100/80 transition hover:bg-white/10"><SkipForward className="h-5 w-5" /></button>
        </div>
      </div>
    </section>
  );
}
