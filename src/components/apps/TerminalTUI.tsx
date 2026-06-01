import { useState, useEffect, useCallback, useRef } from 'react';
import { useDesktop } from '../../context/DesktopContext';
import { playSound } from '../../utils/sounds';

const ASCII_ART = `
      ___           ___           ___     
     /\  \         /\  \         /\__\    
    /::\  \       /::\  \       /::|  |   
   /:/\:\  \     /:/\:\  \     /:|:|  |   
  /::\~\:\  \   /::\~\:\  \   /:/|:|  |__ 
 /:/\:\ \:\__\ /:/\:\ \:\__\ /:/ |:| /\__\
 \/__\:\/:/  / \/_|::\/:/  / \/__|:|/:/  /
      \::/  /     |:|::/  /      |:/:/  / 
      /:/  /      |:|\/__/\      |::/  /  
     /:/  /       |:|  | \:\    /:/  /   
     \/__/         \|__|  \:\  /:/  /    
                           \:\/:/  /     
                            \::/  /      
                             \/__/       
`;

const NAME_ASCII = `
    ____        _   __  __           _              
   |  _ \  __ _| |_|  \/  | ___  ___| |_ ___ _ __ 
   | | | |/ _\` | __| |\/| |/ _ \/ __| __/ _ \ '__|
   | |_| | (_| | |_| |  | |  __/\__ \ ||  __/ |   
   |____/ \__,_|\__|_|  |_|\___||___/\__\___|_|   
`;

const TITLE = 'Full-Stack Developer & System Architect';

const menuItems = ['About Me', 'Works', 'Contact'];

const menuContent: Record<string, { title: string; body: string }> = {
  'About Me': {
    title: 'About Me',
    body: 'DaMasterStroke — Full-Stack Developer & System Architect\n\nCrafting elegant digital experiences through clean code\nand thoughtful architecture. Passionate about building\nperformant applications that make a difference.\n\nLanguages: TypeScript, Rust, Python, Go\nFocus: Web, Systems, CLI tools',
  },
  Works: {
    title: 'Works',
    body: '> Smart Ambulance Booking System\n  Real-time emergency response platform\n  github.com/damasterstroke/smart-ambulance\n\n> SHEBS - Health Ecosystem\n  Integrated health management system\n  github.com/damasterstroke/shebs\n\n> DaMaster Portfolio OS\n  Retro computer-themed portfolio\n\n> NeoVim Config\n  Optimized dev environment config',
  },
  Contact: {
    title: 'Contact',
    body: 'Email: damasterstroke@proton.me\nGitHub: github.com/damasterstroke\nLinkedIn: linkedin.com/in/damasterstroke\nWeb: damasterstroke.dev',
  },
};

const desktopFiles = [
  { id: 'profile', name: 'profile.txt', desc: 'Personal profile information' },
  { id: 'contact', name: 'contact.txt', desc: 'Contact details and links' },
  { id: 'skills', name: 'skills.db', desc: 'Skills database with charts' },
  { id: 'projects', name: 'projects', desc: 'Project showcase' },
  { id: 'secret', name: 'secret.txt', desc: 'Master access instructions' },
  { id: 'terminal', name: 'Terminal', desc: 'Terminal emulator' },
];

type Phase = 'prompt' | 'tui';

export default function TerminalTUI() {
  const { openApp } = useDesktop();
  const [phase, setPhase] = useState<Phase>('prompt');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['Welcome to DaMasterOS Terminal v1.0', 'Type "help" for available commands.', '']);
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

    setHistory(prev => [...prev, `visitor@damasteros ${cwd} $ ${trimmed}`]);
    setInput('');

    if (command === 'ssh' && trimmed === 'ssh visitor@da-master-portfolio') {
      setTimeout(() => setPhase('tui'), 300);
      setSelectedIndex(0);
      setSelectedItem(null);
      return;
    }

    switch (command) {
      case 'help':
        setHistory(prev => [...prev,
          '',
          'Available commands:',
          '  ls              - List desktop files',
          '  cat <file>      - Open a desktop app',
          '  cd <dir>        - Change directory',
          '  pwd             - Print working directory',
          '  ssh <host>      - SSH to remote host',
          '  clear           - Clear terminal',
          '  exit / logout   - Close terminal',
          '  help            - Show this message',
          '',
        ]);
        break;

      case 'ls':
        setHistory(prev => [...prev, ...desktopFiles.map(f => `  ${f.name.padEnd(20)} ${f.desc}`)]);
        break;

      case 'cat': {
        if (!rest) {
          setHistory(prev => [...prev, 'cat: missing operand']);
          break;
        }
        const file = desktopFiles.find(f => f.name === rest || f.id === rest);
        if (!file) {
          setHistory(prev => [...prev, `cat: ${rest}: No such file or directory`]);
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
          setHistory(prev => [...prev, `cd: ${rest}: No such directory`]);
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
        setHistory(prev => [...prev, 'logout', 'Connection closed.']);
        setTimeout(() => setHistory([]), 800);
        break;

      case 'ssh':
        setHistory(prev => [...prev, `ssh: connect to host ${args[1] || 'unknown'} port 22: Connection refused`]);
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
          setHistory(prev => [...prev, `bash: ${command}: command not found`]);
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
          setHistory(prev => [...prev, '', 'Connection to da-master-portfolio closed.', '']);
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
            <div className="tui-version">&gt; DaMasterStroke v0.1 Terminal Portfolio</div>
          </div>
        </div>

        <div className="tui-body">
          {selectedItem ? (
            <div className="tui-selected-content">
              <div className="tui-selected-header">$ cat {selectedItem.toLowerCase().replace(' ', '-')}.md</div>
              <pre className="tui-selected-body">
                {menuContent[selectedItem]?.body}
              </pre>
              <div className="tui-selected-footer">
                Press Esc/Backspace to return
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
                      {index === selectedIndex ? '▶' : ''}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="tui-footer">
                ↑/↓ Navigate · Enter Select · q/ctrl+c Quit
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
          <span className="terminal-prompt-symbol">visitor@damasteros {cwd} $</span>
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
