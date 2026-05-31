export interface Project {
  title: string;
  description: string;
  links: { label: string; url: string }[];
}

export const projectsData: Project[] = [
  {
    title: 'Smart Ambulance Booking System',
    description: 'A real-time emergency response platform connecting hospitals, ambulances, and patients through an intelligent dispatch algorithm.',
    links: [
      { label: 'GitHub', url: 'https://github.com/damasterstroke/smart-ambulance' },
      { label: 'Live Demo', url: '#' },
    ],
  },
  {
    title: 'SHEBS - Smart Health Ecosystem',
    description: 'An integrated health management system with patient records, appointment scheduling, and telemedicine capabilities.',
    links: [
      { label: 'GitHub', url: 'https://github.com/damasterstroke/shebs' },
      { label: 'Documentation', url: '#' },
    ],
  },
  {
    title: 'DaMaster Portfolio OS',
    description: 'This very portfolio! A retro computer-themed interactive portfolio built with React and TypeScript.',
    links: [
      { label: 'Source Code', url: '#' },
    ],
  },
  {
    title: 'NeoVim Config',
    description: 'A carefully crafted Neovim configuration for an optimal development experience, featuring LSP, DAP, and a beautiful UI.',
    links: [
      { label: 'GitHub', url: 'https://github.com/damasterstroke/nvim-config' },
    ],
  },
];
