import { useEffect, useState, useRef } from 'react';
import { bootLogs } from '../data/bootLogs';
import { playSound, stopAllSounds } from '../utils/sounds';

interface BootSequenceProps {
  onComplete: () => void;
}

const asciiAdmin = [
  '   █████╗ ██████╗ ███╗   ███╗██╗███╗   ██╗',
  '  ██╔══██╗██╔══██╗████╗ ████║██║████╗  ██║',
  '  ███████║██║  ██║██╔████╔██║██║██╔██╗ ██║',
  '  ██╔══██║██║  ██║██║╚██╔╝██║██║██║╚██╗██║',
  '  ██║  ██║██████╔╝██║ ╚═╝ ██║██║██║ ╚████║',
  '  ╚═╝  ╚═╝╚═════╝ ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝',
];

const asciiIso = [
  '  ██╗███████╗ ██████╗ ',
  '  ██║██╔════╝██╔═══██╗',
  '  ██║███████╗██║   ██║',
  '  ██║╚════██║██║   ██║',
  '  ██║███████║╚██████╔╝',
  '  ╚═╝╚══════╝ ╚═════╝ ',
];

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [phase, setPhase] = useState<'boot' | 'flash'>('boot');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    playSound('boot-click.mp3');
    setTimeout(() => playSound('boot-hum.mp3'), 400);
  }, []);

  useEffect(() => {
    if (phase === 'boot' && visibleCount < bootLogs.length) {
      const delay = 60 + Math.random() * 80;
      const timer = setTimeout(() => setVisibleCount(prev => prev + 1), delay);
      return () => clearTimeout(timer);
    }
    if (phase === 'boot' && visibleCount >= bootLogs.length) {
      const timer = setTimeout(() => setPhase('flash'), 600);
      return () => clearTimeout(timer);
    }
  }, [phase, visibleCount]);

  useEffect(() => {
    if (phase === 'flash') {
      const doneTimer = setTimeout(() => {
        stopAllSounds();
        playSound('desktop-start.mp3');
        onComplete();
      }, 3200);
      return () => clearTimeout(doneTimer);
    }
  }, [phase, onComplete]);

  useEffect(() => {
    if (phase === 'boot' && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [visibleCount, phase]);

  return (
    <div className="boot-screen">
      {phase === 'boot' ? (
        <div className="boot-logs-new">
          {bootLogs.slice(0, visibleCount).map((log, i) => (
            <div key={i} className={`boot-line ${log.type}`}>
              {log.text || '\u00A0'}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      ) : (
        <div className="boot-flash">
          <div className="boot-flash-ascii">
            {asciiAdmin.map((line, i) => (
              <div key={i} className="flash-line">{line}</div>
            ))}
            <div className="flash-spacer" />
            {asciiIso.map((line, i) => (
              <div key={i} className="flash-line">{line}</div>
            ))}
          </div>
          <div className="flash-divider">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div>
          <div className="flash-status">
            ▸ SYSTEM READY ◂
          </div>
        </div>
      )}
    </div>
  );
}
