import { createContext, useContext } from 'react';

interface DesktopContextValue {
  openApp: (id: string) => void;
}

const DesktopContext = createContext<DesktopContextValue>({ openApp: () => {} });

export const useDesktop = () => useContext(DesktopContext);
export default DesktopContext;
