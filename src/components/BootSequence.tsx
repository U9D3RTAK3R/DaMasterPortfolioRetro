import { useEffect, useState, useRef } from 'react';
import { bootLogs } from '../data/bootLogs';

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (visibleCount < bootLogs.length) {
      const delay = 30 + Math.random() * 60;
      const timer = setTimeout(() => setVisibleCount(prev => prev + 1), delay);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 800);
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
