import { Pause, Play, SkipBack, SkipForward, Music2 } from 'lucide-react';
import type { Track } from '../data/universe';

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

interface Props {
  track: Track;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  language?: 'en' | 'bn';
  onTogglePlay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSeek: (ratio: number) => void;
}

export function SimpleMusicPlayer({ track, isPlaying, currentTime, duration, language = 'en', onTogglePlay, onPrevious, onNext, onSeek }: Props) {
  const bn = language === 'bn';
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  return (
    <section id="music" className="story-section music-section">
      <div className="section-heading">
        <span className="eyebrow"><Music2 size={13} /> {bn ? 'তোমার জন্য কিছু সুর' : 'A LITTLE SOUNDTRACK'}</span>
        <h2>{bn ? 'একটু গান শোনা যাক' : 'Press play, stay a while'}</h2>
        <p>{bn ? 'প্লে চাপলেই গান শুরু হবে।' : 'The music starts only when you press play.'}</p>
      </div>
      <div className="music-player">
        <div className="music-record"><div className="record-grooves"><span /></div></div>
        <div className="music-track-info">
          <small>{bn ? 'এখন বাজছে' : 'NOW PLAYING'}</small>
          <strong>{track.title}</strong>
          <span>{track.subtitle}</span>
        </div>
        <span className="music-note" aria-hidden="true">{track.emoji}</span>
        <input aria-label={bn ? 'গানের অগ্রগতি' : 'Music progress'} type="range" min="0" max="100" value={progress} onChange={(event) => onSeek(Number(event.target.value) / 100)} />
        <div className="music-time"><span>{formatTime(currentTime)}</span><span>{formatTime(duration)}</span></div>
        <div className="music-controls">
          <button type="button" aria-label={bn ? 'আগের গান' : 'Previous track'} onClick={onPrevious}><SkipBack size={18} /></button>
          <button type="button" className="music-play" aria-label={isPlaying ? (bn ? 'গান থামাও' : 'Pause music') : (bn ? 'গান চালাও' : 'Play music')} onClick={onTogglePlay}>{isPlaying ? <Pause size={21} fill="currentColor" /> : <Play size={21} fill="currentColor" />}</button>
          <button type="button" aria-label={bn ? 'পরের গান' : 'Next track'} onClick={onNext}><SkipForward size={18} /></button>
        </div>
      </div>
    </section>
  );
}
