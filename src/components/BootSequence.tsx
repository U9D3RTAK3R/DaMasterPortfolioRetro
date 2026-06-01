import { useEffect, useState, useRef } from 'react';
import { bootLogs } from '../data/bootLogs';
import { playSound, stopAllSounds } from '../utils/sounds';

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visibleCount === 0) {
      playSound('boot-click.mp3');
      setTimeout(() => playSound('boot-hum.mp3'), 400);
    }
  }, []);

  useEffect(() => {
    if (visibleCount < bootLogs.length) {
      const delay = 60 + Math.random() * 80;
      const timer = setTimeout(() => setVisibleCount(prev => prev + 1), delay);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        stopAllSounds();
        playSound('desktop-start.mp3');
        onComplete();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, onComplete]);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [visibleCount]);

  return (
    <div className="boot-screen">
      <div className="boot-logs-new">
        {bootLogs.slice(0, visibleCount).map((log, i) => (
          <div key={i} className={`boot-line ${log.type}`}>
            {log.text || '\u00A0'}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
