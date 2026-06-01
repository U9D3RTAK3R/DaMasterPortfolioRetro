import { useState, useCallback, useEffect } from 'react';
import Monitor from './components/Monitor';
import BootSequence from './components/BootSequence';
import DesktopEnvironment from './components/DesktopEnvironment';
import { playSound, stopAllSounds } from './utils/sounds';
import './styles/global.css';

type ComputerState = 'OFF' | 'BOOTING' | 'DESKTOP';

export default function App() {
  const [state, setState] = useState<ComputerState>('OFF');

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (e.button !== 0) return;
      if (state === 'OFF') return;
      const target = e.target as HTMLElement;
      if (!target.closest('.monitor-screen')) return;
      playSound('mouse-click.mp3');
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [state]);

  const handlePowerClick = useCallback(() => {
    if (state === 'OFF') {
      setState('BOOTING');
    } else {
      stopAllSounds();
      setState('OFF');
    }
  }, [state]);

  const handleBootComplete = useCallback(() => {
    setState('DESKTOP');
  }, []);

  return (
    <div className="app-container" data-state={state}>
      <Monitor state={state} onPowerClick={handlePowerClick}>
        {state === 'BOOTING' && (
          <BootSequence onComplete={handleBootComplete} />
        )}
        {state === 'DESKTOP' && <DesktopEnvironment />}
      </Monitor>
    </div>
  );
}
