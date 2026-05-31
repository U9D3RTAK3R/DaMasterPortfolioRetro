import { FileText, Terminal } from 'lucide-react';

export default function SecretTxt() {
  return (
    <div className="secret-container">
      <div className="secret-header">
        <FileText size={16} />
        <span>secret.txt</span>
      </div>

      <p style={{ color: 'var(--text-primary)', opacity: 0.8, lineHeight: 1.6 }}>
        To access the master terminal, run the following command in a terminal emulator:
      </p>

      <div className="secret-command">
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Terminal size={16} />
          <code>ssh visitor@da-master-portfolio</code>
        </span>
      </div>

      <p className="secret-note">
        Hint: Open the Terminal app on this desktop and type the command above.
      </p>
    </div>
  );
}
