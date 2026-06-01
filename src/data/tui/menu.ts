export const TITLE = 'Full-Stack Developer & System Architect';

export const menuItems = ['About Me', 'Works', 'Contact'];

export interface MenuContentEntry {
  title: string;
  body: string;
}

export const menuContent: Record<string, MenuContentEntry> = {
  'About Me': {
    title: 'About Me',
    body: 'DaMasterStroke — Full-Stack Developer & Jack-Of-All-Trades\n\nCrafting elegant digital experiences through code\nand thoughtful architecture. Passionate about building\nperformant applications that make a difference.\n\nLanguages: TypeScript, Flutter, Python, Go\nFocus: Web, Systems, Data',
  },
  Works: {
    title: 'Works',
    body: '> Smart Emergency Booking System\n  Real-time emergency response platform\n  Link Coming Soon!\n\n> Cognify\n  AI-Powered Personalized & Gamified Learning Platform\n  https://github.com/U9D3RTAK3R/Cognify\n\n> DaMaster Portfolio V1.5\n  Original portfolio\n https://github.com/U9D3RTAK3R/DaMasterPortFolio',
  },
  Contact: {
    title: 'Contact',
    body: 'Email: aritrasaha0508g@gmail.com\nGitHub: github.com/U9D3RTAK3R\nLinkedIn: linkedin.com/in/aritra-saha-a5ab88311/\nWeb: aritra.is-a.dev',
  },
};
