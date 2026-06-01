import { useState, useCallback } from 'react';
import { Volume2, Volume1, VolumeX } from 'lucide-react';
import { setVolume, setMuted, getVolume, isMuted } from '../utils/sounds';

export default function SoundWidget() {
  const [open, setOpen] = useState(false);
  const [vol, setVol] = useState(getVolume);
  const [muted, setMutedState] = useState(isMuted);

  const toggleMute = useCallback(() => {
    const next = !muted;
    setMutedState(next);
    setMuted(next);
  }, [muted]);

  const handleSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVol(v);
    setVolume(v);
    if (muted) {
      setMutedState(false);
      setMuted(false);
    }
  }, [muted]);

  const Icon = muted || vol === 0 ? VolumeX : vol < 0.5 ? Volume1 : Volume2;

  return (
    <div style={{ position: 'relative' }}>
      <button className="sound-button" onClick={() => setOpen(prev => !prev)} title="Sound">
        <Icon size={12} />
      </button>

      {open && (
        <>
          <div className="sound-backdrop" onClick={() => setOpen(false)} />
          <div className="sound-popup volume-popup">
            <div className="sound-popup-title">Volume</div>
            <div className="volume-controls">
              <button className="volume-mute-btn" onClick={toggleMute} title={muted ? 'Unmute' : 'Mute'}>
                {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={muted ? 0 : vol}
                onChange={handleSlider}
                className="volume-slider"
              />
              <span className="volume-percent">{Math.round((muted ? 0 : vol) * 100)}%</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
