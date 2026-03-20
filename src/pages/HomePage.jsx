import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, ShoppingCart, Search, SlidersHorizontal } from 'lucide-react';
import products, { categories } from '../data/products';
import { useCart } from '../data/CartContext';
import ProductCard from '../components/ProductCard';
import BottomNav from '../components/BottomNav';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showSearch, setShowSearch] = useState(false);

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.brand === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, search]);

  const featured = products.filter((p) => p.featured);

  return (
    <div className="phone-frame">
      <div className="page-content home-page">

        <div className="home-header">
          <button className="icon-btn">
            <Menu size={22} />
          </button>
          <motion.h1
            className="store-title"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Headphone Store
          </motion.h1>
          <button
            className="icon-btn cart-btn"
            onClick={() => navigate('/cart')}
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>

        <motion.div
          className="search-bar"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Make a choice"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setShowSearch(true)}
          />
          <button className="filter-btn">
            <SlidersHorizontal size={18} />
          </button>
        </motion.div>

        <motion.div
          className="categories-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="section-title">Categories</h2>
          <div className="categories-row">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.id}
                className={`category-chip ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                whileTap={{ scale: 0.92 }}
              >
                <div className="category-avatar">
                  <span>{cat.letter}</span>
                </div>
                <span className="category-label">{cat.name}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="products-section">
          <div className="section-header">
            <h2 className="section-title">Popular Products</h2>
            <button className="see-all" onClick={() => setActiveCategory('all')}>
              See all
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + search}
              className="products-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.length > 0 ? (
                filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))
              ) : (
                <div className="empty-state">
                  <p>No products found</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
