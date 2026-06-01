export interface Project {
  title: string;
  description: string;
  links: { label: string; url: string }[];
}

export const projectsData: Project[] = [
  {
    title: 'Cognify',
    description: 'AI-Powered Personalized & Gamified Learning Platform',
    links: [
      { label: 'GitHub', url: 'https://github.com/U9D3RTAK3R/Cognify' },
      { label: 'Live Demo', url: 'https://cognify.localplayer.dev/' },
    ],
  },
  {
    title: 'SEBS - Smart Emergency Booking System',
    description: 'An healthcare ecosystem facilitating the rapid response emergency services',
    links: [
      { label: 'GitHub', url: '#' },
      { label: 'Documentation', url: '#' },
    ],
  },
  {
    title: 'DaMaster Portfolio V1.5',
    description: 'The original portfolio that I built with React and TypeScript.',
    links: [
      { label: 'GitHub', url: 'https://github.com/U9D3RTAK3R/DaMasterPortFolio' },
      { label: 'Live Link', url: 'https://aritra.is-a.dev/'},
    ],
  },
  {
    title: 'Coming Soon',
    description: 'Soon of the Coming ~~',
    links: [
      { label: 'Source Code', url: '#' },
    ],
  },
];
