import { createContext, useContext } from 'react';

interface DesktopContextValue {
  openApp: (id: string) => void;
  darkMode: boolean;
}

const DesktopContext = createContext<DesktopContextValue>({ openApp: () => {}, darkMode: true });

export const useDesktop = () => useContext(DesktopContext);
export default DesktopContext;
