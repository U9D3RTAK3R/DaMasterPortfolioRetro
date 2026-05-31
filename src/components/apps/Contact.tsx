import { Mail, GitFork, Link, Globe } from 'lucide-react';

const contacts = [
  { icon: Mail, label: 'Email', value: 'damasterstroke@proton.me', href: 'mailto:damasterstroke@proton.me' },
  { icon: GitFork, label: 'GitHub', value: '@damasterstroke', href: 'https://github.com/damasterstroke' },
  { icon: Link, label: 'LinkedIn', value: 'damasterstroke', href: 'https://linkedin.com/in/damasterstroke' },
  { icon: Globe, label: 'Website', value: 'damasterstroke.dev', href: 'https://damasterstroke.dev' },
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
