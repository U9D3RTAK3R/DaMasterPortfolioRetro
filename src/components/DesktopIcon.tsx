import type { LucideIcon } from 'lucide-react';

interface DesktopIconProps {
  icon: LucideIcon;
  label: string;
  onDoubleClick: () => void;
}

export default function DesktopIcon({ icon: Icon, label, onDoubleClick }: DesktopIconProps) {
  return (
    <div className="desktop-icon" onDoubleClick={onDoubleClick} title={label}>
      <div className="desktop-icon-icon">
        <Icon size={40} />
      </div>
      <span className="desktop-icon-label">{label}</span>
    </div>
  );
}
