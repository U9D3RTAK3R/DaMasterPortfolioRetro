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
          {children}
        </div>

        <div className="monitor-bezel-bottom">
          <div className="monitor-brand">DaMasterOS</div>

          <div className="vrt-slot">
            <div className="vrt-slot-label">VRT</div>
            <div className="vrt-slot-grill">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="vrt-slot-line" />
              ))}
            </div>
          </div>

          <div className="monitor-power-section">
            <div className={`power-led ${poweredOn ? 'on' : ''}`} />
            <button className="power-button-physical" onClick={onPowerClick} title={poweredOn ? 'Power Off' : 'Power On'}>
              <Power size={14} />
            </button>
          </div>
        </div>

        <div className="monitor-stand" />
        <div className="monitor-base" />
      </div>
    </div>
  );
}
