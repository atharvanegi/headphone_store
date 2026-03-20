import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Clock, Heart, User } from 'lucide-react';
import { useCart } from '../data/CartContext';
import './BottomNav.css';

const navItems = [
  { path: '/home', icon: Home, label: 'Home' },
  { path: '/history', icon: Clock, label: 'History' },
  { path: '/favorites', icon: Heart, label: 'Favourite' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { favorites } = useCart();

  return (
    <nav className="bottom-nav">
      {navItems.map(({ path, icon: Icon, label }) => {
        const isActive = location.pathname === path || 
          (path === '/home' && location.pathname.startsWith('/product'));
        const hasBadge = path === '/favorites' && favorites.length > 0;

        return (
          <button
            key={path}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => navigate(path)}
          >
            <div className="nav-icon-wrap">
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              {hasBadge && <span className="nav-badge">{favorites.length}</span>}
            </div>
            <span className="nav-label">{label}</span>
            {isActive && <div className="nav-indicator" />}
          </button>
        );
      })}
    </nav>
  );
}
