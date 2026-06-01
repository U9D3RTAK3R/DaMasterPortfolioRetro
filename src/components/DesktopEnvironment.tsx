import { useReducer, useCallback, useState, useEffect } from 'react';
import { User, Mail, BarChart3, FolderKanban, FileText, Terminal as TerminalIcon, Globe, Radio, Sun, Moon } from 'lucide-react';
import DesktopIcon from './DesktopIcon';
import WindowManager from './WindowManager';
import Profile from './apps/Profile';
import Contact from './apps/Contact';
import SkillsChart from './apps/SkillsChart';
import Projects from './apps/Projects';
import SecretTxt from './apps/SecretTxt';
import TerminalTUI from './apps/TerminalTUI';
import Browser from './apps/Browser';
import Boombox from './apps/Boombox';
import WeatherWidget from './WeatherWidget';
import SoundWidget from './SoundWidget';
import DesktopContext from '../context/DesktopContext';
import { playSound } from '../utils/sounds';

interface OpenWindow {
  id: string;
  title: string;
  component: React.ReactNode;
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
}

interface State {
  windows: OpenWindow[];
  activeWindow: string | null;
}

type Action =
  | { type: 'OPEN'; id: string; title: string; component: React.ReactNode; x: number; y: number; width: number; height: number }
  | { type: 'CLOSE'; id: string }
  | { type: 'MINIMIZE'; id: string }
  | { type: 'TOGGLE_MAXIMIZE'; id: string }
  | { type: 'MAXIMIZE'; id: string }
  | { type: 'FOCUS'; id: string }
  | { type: 'UPDATE_WINDOW_STATE'; id: string; x: number; y: number; width: number; height: number }
  | { type: 'TASKBAR_CLICK'; id: string; currentlyActive: string | null };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'OPEN': {
      const existing = state.windows.find(w => w.id === action.id);
      if (existing) {
        if (existing.minimized) {
          return {
            windows: state.windows.map(w => w.id === action.id ? { ...w, minimized: false } : w),
            activeWindow: action.id,
          };
        }
        return { ...state, activeWindow: action.id };
      }
      return {
        windows: [...state.windows, {
          id: action.id, title: action.title, component: action.component,
          x: action.x, y: action.y, width: action.width, height: action.height,
          minimized: false, maximized: false,
        }],
        activeWindow: action.id,
      };
    }
    case 'CLOSE':
      return {
        windows: state.windows.filter(w => w.id !== action.id),
        activeWindow: state.activeWindow === action.id ? null : state.activeWindow,
      };
    case 'MINIMIZE':
      return {
        windows: state.windows.map(w => w.id === action.id ? { ...w, minimized: true } : w),
        activeWindow: state.activeWindow === action.id ? null : state.activeWindow,
      };
    case 'TOGGLE_MAXIMIZE':
      return {
        ...state,
        windows: state.windows.map(w => w.id === action.id ? { ...w, maximized: !w.maximized } : w),
      };
    case 'MAXIMIZE':
      return {
        ...state,
        windows: state.windows.map(w => w.id === action.id ? { ...w, maximized: true } : w),
      };
    case 'FOCUS':
      return { ...state, activeWindow: action.id };
    case 'UPDATE_WINDOW_STATE':
      return {
        ...state,
        windows: state.windows.map(w =>
          w.id === action.id
            ? { ...w, x: action.x, y: action.y, width: action.width, height: action.height }
            : w
        ),
      };
    case 'TASKBAR_CLICK': {
      const win = state.windows.find(w => w.id === action.id);
      if (!win) return state;
      if (win.minimized) {
        return {
          windows: state.windows.map(w => w.id === action.id ? { ...w, minimized: false } : w),
          activeWindow: action.id,
        };
      }
      if (action.currentlyActive === action.id) {
        return {
          windows: state.windows.map(w => w.id === action.id ? { ...w, minimized: true } : w),
          activeWindow: null,
        };
      }
      return { ...state, activeWindow: action.id };
    }
    default:
      return state;
  }
}

const initialState: State = { windows: [], activeWindow: null };

export default function DesktopEnvironment() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { windows, activeWindow } = state;
  const [istTime, setIstTime] = useState('');
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const ist = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      setIstTime(ist);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const openWindow = useCallback((id: string, title: string, component: React.ReactNode, x = 100, y = 60, width = 500, height = 400) => {
    dispatch({ type: 'OPEN', id, title, component, x, y, width, height });
  }, []);

  const openApp = useCallback((id: string) => {
    const icon = icons.find(i => i.id === id);
    if (!icon) return;
    const baseX = icon.x || 100 + (windows.length * 30);
    const baseY = icon.y || 60 + (windows.length * 30);
    openWindow(icon.id, icon.title, icon.component, baseX, baseY, icon.width || 500, icon.height || 400);
  }, [openWindow, windows.length]);

  const maximizeWindow = useCallback((id: string) => {
    dispatch({ type: 'MAXIMIZE', id });
  }, []);

  const icons = [
    { id: 'profile', label: 'profile.txt', icon: User, component: <Profile />, title: 'profile.txt' },
    { id: 'contact', label: 'contact.txt', icon: Mail, component: <Contact />, title: 'contact.txt' },
    { id: 'skills', label: 'skills.db', icon: BarChart3, component: <SkillsChart />, title: 'skills.db' },
    { id: 'projects', label: 'Projects', icon: FolderKanban, component: <Projects />, title: 'Projects' },
    { id: 'secret', label: 'secret.txt', icon: FileText, component: <SecretTxt />, title: 'secret.txt', x: 300, y: 60 },
    { id: 'terminal', label: 'Terminal', icon: TerminalIcon, component: <TerminalTUI />, title: 'Terminal', x: 400, y: 80, width: 600, height: 420 },
    { id: 'browser', label: 'Browser', icon: Globe, component: <Browser />, title: 'Browser', x: 500, y: 60, width: 560, height: 520 },
    { id: 'boombox', label: 'Boombox', icon: Radio, component: <Boombox />, title: 'Boombox', x: 600, y: 200, width: 440, height: 520 },
  ];

  const getWindowPosition = (icon: typeof icons[0]) => {
    const baseX = icon.x || 100 + (windows.length * 30);
    const baseY = icon.y || 60 + (windows.length * 30);
    return { x: baseX, y: baseY, width: icon.width || 500, height: icon.height || 400 };
  };

  return (
    <DesktopContext.Provider value={{ openApp, darkMode, maximizeWindow }}>
    <div className="desktop" data-theme={darkMode ? 'dark' : 'light'}>
      <div className="desktop-wallpaper">
        <div className="desktop-background-text">
          RETRO PORTFOLIO<br />VERSION 1.0
        </div>
        <div className="desktop-icons">
          {icons.map(item => (
            <DesktopIcon
              key={item.id}
              icon={item.icon}
              label={item.label}
              onDoubleClick={() => {
                const pos = getWindowPosition(item);
                openWindow(item.id, item.title, item.component, pos.x, pos.y, pos.width, pos.height);
              }}
            />
          ))}
        </div>

        {windows.map(win => (
          <div key={win.id} style={{ display: win.minimized ? 'none' : undefined }}>
            <WindowManager
              title={win.title}
              onClose={() => { playSound('window-close.mp3'); dispatch({ type: 'CLOSE', id: win.id }); }}
              onMinimize={() => dispatch({ type: 'MINIMIZE', id: win.id })}
              onMaximize={() => dispatch({ type: 'TOGGLE_MAXIMIZE', id: win.id })}
              onFocus={() => dispatch({ type: 'FOCUS', id: win.id })}
              onUpdateState={(x, y, width, height) =>
                dispatch({ type: 'UPDATE_WINDOW_STATE', id: win.id, x, y, width, height })
              }
              isMaximized={win.maximized}
              x={win.x}
              y={win.y}
              width={win.width}
              height={win.height}
              zIndex={win.id === activeWindow ? 10 : 1}
            >
              {win.component}
            </WindowManager>
          </div>
        ))}
      </div>

      <div className="taskbar">
        <span className="os-title">DaMasterOS</span>
        {windows.map(win => (
          <div
            key={win.id}
            className={`taskbar-app ${activeWindow === win.id && !win.minimized ? 'active' : ''} ${win.minimized ? 'minimized' : ''}`}
            onClick={() => dispatch({ type: 'TASKBAR_CLICK', id: win.id, currentlyActive: activeWindow })}
          >
            {win.title}
          </div>
        ))}
        <div className="status-area">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(prev => !prev)}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun size={12} /> : <Moon size={12} />}
          </button>
          <WeatherWidget />
          <SoundWidget />
          <div className="taskbar-time">{istTime} IST</div>
        </div>
      </div>
    </div>
    </DesktopContext.Provider>
  );
}
