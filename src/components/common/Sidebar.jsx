import { useClock } from '../../hooks/useClock';

const NAV_ITEMS = [
  { id: 'hero',     icon: '⌂', label: 'Home' },
  { id: 'projects', icon: '◈', label: 'Projects' },
  { id: 'skills',   icon: '⬡', label: 'Stack' },
  { id: 'about',    icon: '◎', label: 'About' },
  { id: 'contact',  icon: '◉', label: 'Contact' },
];

export default function Sidebar({ active, onNav }) {
  const time = useClock();

  return (
    <nav className="sidebar">
      <div className="logo-mark">CJ</div>

      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          className={`nav-btn${active === item.id ? ' active' : ''}`}
          onClick={() => onNav(item.id)}
          aria-label={item.label}
        >
          {item.icon}
          <span className="nav-tooltip">{item.label}</span>
        </button>
      ))}

      <div className="sidebar-bottom">
        <div className="status-dot" aria-label="Disponible" />
        <span className="sidebar-time">{time}</span>
      </div>
    </nav>
  );
}
