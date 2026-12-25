import { Home, User, Cpu, FolderGit2, Mail } from 'lucide-react';
import './MobileBottomNav.css';

const mobileItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function MobileBottomNav({ activeSection }) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      {mobileItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-bottom-item ${isActive ? 'mobile-bottom-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="mobile-bottom-icon">
              <Icon size={18} />
            </span>
            <span className="mobile-bottom-label">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
