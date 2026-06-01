export interface DesktopFileEntry {
  id: string;
  name: string;
  desc: string;
}

export const desktopFiles: DesktopFileEntry[] = [
  { id: 'profile', name: 'profile.txt', desc: 'Personal profile information' },
  { id: 'contact', name: 'contact.txt', desc: 'Contact details and links' },
  { id: 'skills', name: 'skills.db', desc: 'Skills database with charts' },
  { id: 'projects', name: 'projects', desc: 'Project showcase' },
  { id: 'secret', name: 'secret.txt', desc: 'Master access instructions' },
];
