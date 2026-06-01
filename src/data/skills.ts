export interface Skill {
  name: string;
  category: string;
  level: number;
}

export const skillsData: Skill[] = [
  { name: 'React', category: 'Frontend', level: 90 },
  { name: 'TypeScript', category: 'Frontend', level: 90 },
  { name: 'Node.js', category: 'Backend', level: 80 },
  { name: 'Rust', category: 'Systems', level: 30 },
  { name: 'Tauri', category: 'Systems', level: 25 },
  { name: 'Python', category: 'Backend', level: 95 },
  { name: 'PostgreSQL', category: 'Database', level: 70 },
  { name: 'Docker', category: 'DevOps', level: 35 },
  { name: 'Linux', category: 'Systems', level: 80 },
  { name: 'Git', category: 'DevOps', level: 95 },
  { name: 'MongoDB', category: 'Database', level: 75 },
  { name: 'CSS/SASS', category: 'Frontend', level: 85 },
  { name: 'Flutter', category: 'Frontend', level: 70 },
  { name: 'MySQL', category: 'Database', level: 90 },
  { name: 'FireBase', category: 'Backend', level: 80 },
  { name: 'GoLang', category: 'Backend', level: 75 },
  { name: 'C', category: 'Systems', level: 85 },
  { name: 'C++', category: 'Systems', level: 75 },
  { name: 'Java', category: 'Backend', level: 65 },
];
