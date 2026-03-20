import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, User, MapPin, CreditCard, Bell, HelpCircle,
  Settings, LogOut, ChevronRight, Package, Heart
} from 'lucide-react';
import { useCart } from '../data/CartContext';
import BottomNav from '../components/BottomNav';
import './ProfilePage.css';

const menuItems = [
  { icon: Package, label: 'My Orders', badge: '3' },
  { icon: Heart, label: 'Wishlist' },
  { icon: MapPin, label: 'Shipping Address' },
  { icon: CreditCard, label: 'Payment Methods' },
  { icon: Bell, label: 'Notifications', badge: '5' },
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help & Support' },
];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { favorites, cartCount } = useCart();

  return (
    <div className="phone-frame">
      <div className="page-content profile-page">
        <div className="profile-header">
          <motion.button
            className="back-btn"
            onClick={() => navigate(-1)}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="profile-title">Profile</h1>
        </div>

        {/* User Card */}
        <motion.div
          className="user-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="user-avatar">
            <User size={32} strokeWidth={1.5} />
          </div>
          <div className="user-info">
            <h2 className="user-name">Guest User</h2>
            <p className="user-email">Sign in to save your data</p>
          </div>
          <button className="btn-outline sign-in-btn">Sign In</button>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          className="stats-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-item">
            <span className="stat-number">{cartCount}</span>
            <span className="stat-label">In Cart</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{favorites.length}</span>
            <span className="stat-label">Wishlist</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">0</span>
            <span className="stat-label">Orders</span>
          </div>
        </motion.div>

        {/* Menu */}
        <div className="profile-menu">
          {menuItems.map((item, i) => (
            <motion.button
              key={item.label}
              className="menu-item"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
            >
              <div className="menu-icon">
                <item.icon size={20} />
              </div>
              <span className="menu-label">{item.label}</span>
              {item.badge && <span className="menu-badge">{item.badge}</span>}
              <ChevronRight size={18} className="menu-arrow" />
            </motion.button>
          ))}
        </div>

        {/* Logout */}
        <motion.button
          className="logout-btn"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <LogOut size={18} />
          <span>Log Out</span>
        </motion.button>
      </div>

      <BottomNav />
    </div>
  );
}
