import { useState, useEffect, useCallback, useRef } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import { playSound } from '../../utils/sounds';
import { ASCII_ART, NAME_ASCII } from '../../data/tui/ascii';
import { TITLE, menuItems, menuContent } from '../../data/tui/menu';
import { desktopFiles } from '../../data/tui/files';
import { welcomeMessage, helpHint, helpText, errorMessages, tuiStrings, promptSymbol } from '../../data/tui/strings';

type Phase = 'prompt' | 'tui';

export default function TerminalTUI() {
  const { openApp, maximizeWindow } = useDesktop();
  const [phase, setPhase] = useState<Phase>('prompt');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([welcomeMessage, helpHint, '']);
  const [cwd, setCwd] = useState('~');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase === 'prompt' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [phase]);

  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim();
    const args = trimmed.split(/\s+/);
    const command = args[0].toLowerCase();
    const rest = args.slice(1).join(' ');

    setHistory(prev => [...prev, `${promptSymbol} ${cwd} $ ${trimmed}`]);
    setInput('');

    if (command === 'ssh' && trimmed === 'ssh visitor@portfolio') {
      maximizeWindow('terminal');
      setTimeout(() => setPhase('tui'), 300);
      setSelectedIndex(0);
      setSelectedItem(null);
      return;
    }

    switch (command) {
      case 'help':
        setHistory(prev => [...prev, ...helpText]);
        break;

      case 'ls':
        setHistory(prev => [...prev, ...desktopFiles.map(f => `  ${f.name.padEnd(20)} ${f.desc}`)]);
        break;

      case 'cat': {
        if (!rest) {
          setHistory(prev => [...prev, errorMessages.catMissingOperand]);
          break;
        }
        const file = desktopFiles.find(f => f.name === rest || f.id === rest);
        if (!file) {
          setHistory(prev => [...prev, errorMessages.catNoSuchFile(rest)]);
          break;
        }
        openApp(file.id);
        break;
      }

      case 'cd':
        if (!rest || rest === '~' || rest === '/home/visitor') {
          setCwd('~');
        } else if (rest === '..') {
          setCwd('~');
        } else if (rest === '.') {
          // stay
        } else if (desktopFiles.find(f => f.name === rest || f.id === rest)) {
          setCwd(`~/${rest}`);
        } else {
          setHistory(prev => [...prev, errorMessages.cdNoSuchDir(rest)]);
        }
        break;

      case 'pwd':
        setHistory(prev => [...prev, `/home/visitor${cwd === '~' ? '' : '/' + cwd.slice(1)}`]);
        break;

      case 'clear':
        setHistory([]);
        break;

      case 'exit':
      case 'logout':
        setHistory(prev => [...prev, 'logout', tuiStrings.connectionClosed]);
        setTimeout(() => setHistory([]), 800);
        break;

      case 'ssh':
        setHistory(prev => [...prev, errorMessages.sshRefused(args[1] || 'unknown')]);
        break;

      case 'whoami':
        setHistory(prev => [...prev, 'visitor']);
        break;

      case 'date':
        setHistory(prev => [...prev, new Date().toString()]);
        break;

      case 'echo':
        setHistory(prev => [...prev, rest || '']);
        break;

      default:
        if (trimmed) {
          setHistory(prev => [...prev, errorMessages.commandNotFound(command)]);
          if (command !== 'ssh') playSound('error.mp3');
        }
        break;
    }
  }, [cwd, openApp]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    }
  }, [input, handleCommand]);

  useEffect(() => {
    if (phase !== 'tui') return;

    const handleKey = (e: KeyboardEvent) => {
      if (phase === 'tui' && !selectedItem) {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex(prev => (prev > 0 ? prev - 1 : menuItems.length - 1));
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex(prev => (prev < menuItems.length - 1 ? prev + 1 : 0));
        } else if (e.key === 'Enter') {
          setSelectedItem(menuItems[selectedIndex]);
        } else if (e.key === 'q' || (e.ctrlKey && e.key === 'c')) {
          setPhase('prompt');
          setHistory(prev => [...prev, '', tuiStrings.connectionClosed, '']);
          setSelectedItem(null);
          setSelectedIndex(0);
        }
      } else if (phase === 'tui' && selectedItem) {
        if (e.key === 'Escape' || e.key === 'q' || (e.ctrlKey && e.key === 'c') || e.key === 'Backspace') {
          e.preventDefault();
          setSelectedItem(null);
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, selectedIndex, selectedItem]);

  if (phase === 'tui') {
    return (
      <div className="tui-container">
        <div className="tui-header-row">
          <pre className="tui-ascii">{ASCII_ART}</pre>
          <div className="tui-name-section">
            <pre className="tui-name-ascii">{NAME_ASCII}</pre>
            <div className="tui-title">{TITLE}</div>
            <div className="tui-version">{tuiStrings.version}</div>
          </div>
        </div>

        <div className="tui-body">
          {selectedItem ? (
            <div className="tui-selected-content">
              <div className="tui-selected-header">{tuiStrings.tuiCatPrefix(selectedItem)}</div>
              <pre className="tui-selected-body">
                {menuContent[selectedItem]?.body}
              </pre>
              <div className="tui-selected-footer">
                {tuiStrings.backHint}
              </div>
            </div>
          ) : (
            <>
              <div className="tui-menu">
                {menuItems.map((item, index) => (
                  <div
                    key={item}
                    className={`tui-menu-item ${index === selectedIndex ? 'selected' : ''}`}
                  >
                    <span className="tui-menu-arrow">
                      {index === selectedIndex ? '\u25B6' : ''}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="tui-footer">
                {tuiStrings.navHint}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="terminal-container">
      <div className="terminal-history">
        {history.map((line, i) => (
          <div key={i} className="terminal-history-line">{line}</div>
        ))}
        <div ref={historyEndRef} />
      </div>
      <div className="terminal-prompt-container">
        <div className="terminal-prompt-line">
          <span className="terminal-prompt-symbol">{promptSymbol} {cwd} $</span>
          <input
            ref={inputRef}
            className="terminal-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoFocus
          />
        </div>
      </div>
    </div>
  );
}
