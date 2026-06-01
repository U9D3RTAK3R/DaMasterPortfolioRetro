import { Mail, GitFork, Link, Globe } from 'lucide-react';

const contacts = [
  { icon: Mail, label: 'Email', value: 'aritrasaha0508g@gmail.com', href: 'mailto:aritrasaha0508g@gmail.com' },
  { icon: GitFork, label: 'GitHub', value: '@U9D3RTAK3R', href: 'https://github.com/U9D3RTAK3R' },
  { icon: Link, label: 'LinkedIn', value: 'Aritra Saha', href: 'https://www.linkedin.com/in/aritra-saha-a5ab88311/' },
  { icon: Globe, label: 'Website', value: 'aritra.is-a.dev', href: 'https://aritra.is-a.dev' },
];

export default function Contact() {
  return (
    <div className="contact-container">
      {contacts.map(({ icon: Icon, label, value, href }) => (
        <a key={label} className="contact-item" href={href} target="_blank" rel="noopener noreferrer">
          <Icon className="contact-icon" />
          <span className="contact-label">{label}</span>
          <span className="contact-value">{value}</span>
        </a>
      ))}
    </div>
  );
}
