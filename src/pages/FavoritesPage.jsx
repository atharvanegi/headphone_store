import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart } from 'lucide-react';
import products from '../data/products';
import { useCart } from '../data/CartContext';
import ProductCard from '../components/ProductCard';
import BottomNav from '../components/BottomNav';
import './FavoritesPage.css';

export default function FavoritesPage() {
  const navigate = useNavigate();
  const { favorites } = useCart();

  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="phone-frame">
      <div className="page-content favorites-page">
        <div className="fav-header">
          <motion.button
            className="back-btn"
            onClick={() => navigate(-1)}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="fav-title">Favourites</h1>
          <span className="fav-count">{favorites.length} items</span>
        </div>

        {favProducts.length === 0 ? (
          <motion.div
            className="empty-fav"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="empty-fav-icon">
              <Heart size={48} strokeWidth={1.2} />
            </div>
            <h2>No favourites yet</h2>
            <p>Start adding items you love!</p>
            <button className="btn-primary" onClick={() => navigate('/home')}>
              Browse Products
            </button>
          </motion.div>
        ) : (
          <div className="fav-grid">
            {favProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
