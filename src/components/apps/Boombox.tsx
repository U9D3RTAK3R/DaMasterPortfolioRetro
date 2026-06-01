import { useState, useCallback, useRef, useEffect } from 'react';
import songs from '../../data/songs';
import type { Song } from '../../data/songs';

type DeckState = 'EMPTY' | 'LOADED' | 'PLAYING' | 'PAUSED';

export default function Boombox() {
  const [deckState, setDeckState] = useState<DeckState>('EMPTY');
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.ontimeupdate = null;
      audioRef.current = null;
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  }, []);

  const loadAudio = useCallback((song: Song) => {
    stopAudio();
    if (!song.src) return;
    const audio = new Audio(song.src);
    audio.volume = volume / 100;
    audio.onended = () => {
      stopAudio();
      setProgress(0);
      setDeckState('LOADED');
    };
    audioRef.current = audio;
  }, [stopAudio, volume]);

  const startProgressTracking = useCallback(() => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    progressIntervalRef.current = setInterval(() => {
      if (audioRef.current && !audioRef.current.paused) {
        const pct = (audioRef.current.currentTime / audioRef.current.duration) * 100;
        setProgress(Math.min(pct, 100));
      }
    }, 100);
  }, []);

  const insertCassette = useCallback((song: Song) => {
    if (deckState === 'PLAYING' || deckState === 'PAUSED') return;
    stopAudio();
    setCurrentSong(song);
    setDeckState('LOADED');
    setProgress(0);
    loadAudio(song);
  }, [deckState, stopAudio, loadAudio]);

  const ejectCassette = useCallback(() => {
    stopAudio();
    setCurrentSong(null);
    setDeckState('EMPTY');
    setProgress(0);
  }, [stopAudio]);

  const play = useCallback(() => {
    if (deckState === 'PAUSED') {
      audioRef.current?.play();
      setDeckState('PLAYING');
      startProgressTracking();
    } else if (deckState === 'LOADED') {
      audioRef.current?.play();
      setDeckState('PLAYING');
      startProgressTracking();
    }
  }, [deckState, startProgressTracking]);

  const pause = useCallback(() => {
    if (deckState === 'PLAYING') {
      audioRef.current?.pause();
      setDeckState('PAUSED');
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }
  }, [deckState]);

  const stop = useCallback(() => {
    if (deckState === 'PLAYING' || deckState === 'PAUSED') {
      audioRef.current?.pause();
      if (audioRef.current) audioRef.current.currentTime = 0;
      setDeckState('LOADED');
      setProgress(0);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    }
  }, [deckState]);

  const nextTrack = useCallback(() => {
    if (!currentSong) return;
    const idx = songs.findIndex(s => s.id === currentSong.id);
    const next = songs[(idx + 1) % songs.length];
    stopAudio();
    setCurrentSong(next);
    setProgress(0);
    loadAudio(next);
    setDeckState('LOADED');
  }, [currentSong, stopAudio, loadAudio]);

  const prevTrack = useCallback(() => {
    if (!currentSong) return;
    const idx = songs.findIndex(s => s.id === currentSong.id);
    const prev = songs[(idx - 1 + songs.length) % songs.length];
    stopAudio();
    setCurrentSong(prev);
    setProgress(0);
    loadAudio(prev);
    setDeckState('LOADED');
  }, [currentSong, stopAudio, loadAudio]);

  const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v / 100;
  }, []);

  const canInsert = deckState === 'EMPTY';

  useEffect(() => {
    return () => stopAudio();
  }, [stopAudio]);

  return (
    <div className="boombox-container">
      <div className="boombox-body">
        <div className="boombox-speakers">
          <div className="boombox-speaker">
            <div className="boombox-speaker-grille">
              {Array.from({ length: 20 }).map((_, i) => (
                <span key={i} className="grille-dot" />
              ))}
            </div>
            <span className="boombox-speaker-label">L</span>
          </div>
          <div className="boombox-speaker">
            <div className="boombox-speaker-grille">
              {Array.from({ length: 20 }).map((_, i) => (
                <span key={i} className="grille-dot" />
              ))}
            </div>
            <span className="boombox-speaker-label">R</span>
          </div>
        </div>

        <div className="boombox-deck">
          {currentSong ? (
            <>
              <div className="boombox-deck-reels">
                <div className={`reel ${deckState === 'PLAYING' ? 'reel-spin' : ''}`}>
                  <div className="reel-inner" />
                </div>
                <div className={`reel ${deckState === 'PLAYING' ? 'reel-spin' : ''}`}>
                  <div className="reel-inner" />
                </div>
              </div>
              {currentSong.cover && (
                <img className="boombox-deck-cover" src={currentSong.cover} alt={currentSong.title} />
              )}
              <div className="boombox-deck-info">
                <div className="boombox-deck-title">{currentSong.title}</div>
                <div className="boombox-deck-artist">{currentSong.artist}</div>
              </div>
              <div className="boombox-deck-progress">
                <div className="boombox-progress-track">
                  <div
                    className="boombox-progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="boombox-progress-time">
                  {currentSong.src
                    ? `${Math.floor(progress / 10)}:${String(Math.floor((progress % 10) * 6)).padStart(2, '0')}`
                    : '--:--'}
                </span>
              </div>
              <button className="boombox-eject-btn" onClick={ejectCassette} title="Eject">
                ⏏
              </button>
            </>
          ) : (
            <div className="boombox-deck-empty">
              <div className="boombox-deck-empty-icon">💿</div>
              <div className="boombox-deck-empty-text">No Cassette</div>
              <div className="boombox-deck-empty-hint">Select a cassette below</div>
            </div>
          )}
        </div>

        <div className="boombox-controls">
          <button className="boombox-ctrl-btn" onClick={prevTrack} disabled={!currentSong} title="Previous">
            ⏮
          </button>
          {deckState === 'PLAYING' ? (
            <button className="boombox-ctrl-btn boombox-ctrl-btn-primary" onClick={pause} title="Pause">
              ⏸
            </button>
          ) : (
            <button
              className="boombox-ctrl-btn boombox-ctrl-btn-primary"
              onClick={play}
              disabled={deckState !== 'LOADED' && deckState !== 'PAUSED'}
              title="Play"
            >
              ▶
            </button>
          )}
          <button className="boombox-ctrl-btn" onClick={stop} disabled={deckState !== 'PLAYING' && deckState !== 'PAUSED'} title="Stop">
            ⏹
          </button>
          <button className="boombox-ctrl-btn" onClick={nextTrack} disabled={!currentSong} title="Next">
            ⏭
          </button>
          <div className="boombox-volume-area">
            <span className="boombox-volume-label">VOL</span>
            <input
              className="boombox-volume-slider"
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={handleVolumeChange}
            />
          </div>
        </div>
      </div>

      <div className="boombox-cassettes">
        <div className="boombox-cassettes-title">Cassettes</div>
        <div className="boombox-cassettes-list">
          {songs.map(song => (
            <button
              key={song.id}
              className={`boombox-cassette ${currentSong?.id === song.id ? 'boombox-cassette-active' : ''}`}
              onClick={() => insertCassette(song)}
              disabled={!canInsert}
            >
              <div className="boombox-cassette-body">
                {song.cover && <img className="boombox-cassette-cover" src={song.cover} alt={song.title} />}
                <div className="boombox-cassette-reel">
                  <div className="boombox-cassette-reel-hole" />
                </div>
                <div className="boombox-cassette-reel">
                  <div className="boombox-cassette-reel-hole" />
                </div>
              </div>
              <div className="boombox-cassette-label">
                <div className="boombox-cassette-title">{song.title}</div>
                <div className="boombox-cassette-artist">{song.artist}</div>
              </div>
              <div className="boombox-cassette-arrow">▶</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
