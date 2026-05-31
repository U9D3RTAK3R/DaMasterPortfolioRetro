import { Power } from 'lucide-react';

interface MonitorProps {
  state: 'OFF' | 'BOOTING' | 'DESKTOP';
  children: React.ReactNode;
  onPowerClick: () => void;
}

export default function Monitor({ state, children, onPowerClick }: MonitorProps) {
  const poweredOn = state !== 'OFF';

  return (
    <div className={`monitor-wrapper ${poweredOn ? 'powered-on' : ''}`}>
      <div className="monitor">
        <div className={`monitor-screen ${poweredOn ? 'on' : ''}`}>
          {state === 'OFF' && (
            <div className="power-button-container">
              <button className="power-button" onClick={onPowerClick} title="Power On">
                <Power className="power-icon" />
              </button>
              <span className="power-label">PRESS TO BOOT</span>
            </div>
          )}
          {children}

          {(state === 'BOOTING' || state === 'DESKTOP') && (
            <button
              className="power-button-corner"
              onClick={onPowerClick}
              title={state === 'DESKTOP' ? 'Shut Down' : 'Power Off'}
            >
              <Power size={16} />
            </button>
          )}
        </div>
        <div className="monitor-stand" />
        <div className="monitor-base" />
      </div>
    </div>
  );
}
