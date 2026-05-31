import { useState } from 'react';
import { Volume2 } from 'lucide-react';

const soundPlaceholders = [
  'boot-click.wav',
  'boot-hum.wav',
  'desktop-start.wav',
  'window-open.wav',
  'window-close.wav',
  'error.wav',
  'notification.wav',
];

export default function SoundWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      <button
        className="sound-button"
        onClick={() => setOpen(prev => !prev)}
        title="Sound Assets"
      >
        <Volume2 size={14} />
      </button>

      {open && (
        <>
          <div className="sound-backdrop" onClick={() => setOpen(false)} />
          <div className="sound-popup">
            <div className="sound-popup-title">Sound Assets</div>
            <div className="sound-popup-note">
              Placeholder files — add your own .wav or .mp3 files
            </div>
            <div className="sound-file-list">
              {soundPlaceholders.map(file => (
                <div key={file} className="sound-file-item">
                  <span className="sound-file-icon">♪</span>
                  <span className="sound-file-name">{file}</span>
                  <span className="sound-file-status">[missing]</span>
                </div>
              ))}
            </div>
            <div className="sound-popup-path">
              /src/assets/sounds/
            </div>
          </div>
        </>
      )}
    </div>
  );
}
