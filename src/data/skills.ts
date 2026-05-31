export interface Skill {
  name: string;
  category: string;
  level: number;
}

export const skillsData: Skill[] = [
  { name: 'React', category: 'Frontend', level: 90 },
  { name: 'TypeScript', category: 'Frontend', level: 85 },
  { name: 'Node.js', category: 'Backend', level: 80 },
  { name: 'Rust', category: 'Systems', level: 60 },
  { name: 'Tauri', category: 'Systems', level: 55 },
  { name: 'Python', category: 'Backend', level: 75 },
  { name: 'PostgreSQL', category: 'Database', level: 70 },
  { name: 'Docker', category: 'DevOps', level: 65 },
  { name: 'Linux', category: 'Systems', level: 85 },
  { name: 'Git', category: 'DevOps', level: 80 },
  { name: 'MongoDB', category: 'Database', level: 65 },
  { name: 'CSS/SASS', category: 'Frontend', level: 85 },
];
