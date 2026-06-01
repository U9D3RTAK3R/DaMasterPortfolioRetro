import { createContext, useContext } from 'react';

interface DesktopContextValue {
  openApp: (id: string) => void;
  darkMode: boolean;
  maximizeWindow: (id: string) => void;
}

const DesktopContext = createContext<DesktopContextValue>({ openApp: () => {}, darkMode: true, maximizeWindow: () => {} });

export const useDesktop = () => useContext(DesktopContext);
export default DesktopContext;
