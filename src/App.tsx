import { useState, useCallback } from 'react';
import Monitor from './components/Monitor';
import BootSequence from './components/BootSequence';
import DesktopEnvironment from './components/DesktopEnvironment';
import './styles/global.css';

type ComputerState = 'OFF' | 'BOOTING' | 'DESKTOP';

export default function App() {
  const [state, setState] = useState<ComputerState>('OFF');

  const handlePowerClick = useCallback(() => {
    if (state === 'OFF') {
      setState('BOOTING');
    } else {
      setState('OFF');
    }
  }, [state]);

  const handleBootComplete = useCallback(() => {
    setState('DESKTOP');
  }, []);

  return (
    <div className="app-container">
      <Monitor state={state} onPowerClick={handlePowerClick}>
        {state === 'BOOTING' && (
          <BootSequence onComplete={handleBootComplete} />
        )}
        {state === 'DESKTOP' && <DesktopEnvironment />}
      </Monitor>
    </div>
  );
}
