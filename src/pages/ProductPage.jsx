import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, ShoppingCart, Star, Check, Minus, Plus, Share2 } from 'lucide-react';
import products from '../data/products';
import { useCart } from '../data/CartContext';
import BottomNav from '../components/BottomNav';
import './ProductPage.css';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart, favorites, toggleFavorite, cartCount } = useCart();

  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) {
    return (
      <div className="phone-frame">
        <div className="page-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p>Product not found</p>
        </div>
      </div>
    );
  }

  const isFav = favorites.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, product.colorNames[selectedColor]);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={18}
          fill={i <= Math.floor(rating) ? '#FFB800' : i - 0.5 <= rating ? '#FFB800' : 'none'}
          color={i <= rating ? '#FFB800' : '#D4D4D4'}
          strokeWidth={1.5}
        />
      );
    }
    return stars;
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="phone-frame">
      <div className="page-content product-page">
        {/* Hero Image Section */}
        <motion.div
          className="product-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Top Bar */}
          <div className="product-top-bar">
            <motion.button
              className="back-btn"
              onClick={() => navigate(-1)}
              whileTap={{ scale: 0.9 }}
            >
              <ArrowLeft size={20} />
            </motion.button>
            <div className="top-actions">
              <motion.button
                className={`action-circle ${isFav ? 'fav-active' : ''}`}
                onClick={() => toggleFavorite(product.id)}
                whileTap={{ scale: 0.9 }}
              >
                <Heart size={18} fill={isFav ? 'var(--red-primary)' : 'none'} />
              </motion.button>
              <motion.button className="action-circle" whileTap={{ scale: 0.9 }}>
                <Share2 size={18} />
              </motion.button>
            </div>
          </div>

          {discount > 10 && (
            <motion.div
              className="discount-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring' }}
            >
              -{discount}%
            </motion.div>
          )}

          <motion.img
            src={product.image}
            alt={product.name}
            className="hero-image"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: 'spring' }}
          />
        </motion.div>

        {/* Product Info Section */}
        <motion.div
          className="product-info-section"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* Name & Price */}
          <div className="name-price-row">
            <div>
              <span className="product-brand">{product.brand}</span>
              <h1 className="product-name">{product.name}</h1>
            </div>
            <div className="price-block">
              <span className="product-price">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="product-original">${product.originalPrice}</span>
              )}
            </div>
          </div>

          {/* Rating */}
          <div className="rating-row">
            <div className="stars">{renderStars(product.rating)}</div>
            <span className="rating-text">{product.rating}</span>
            <span className="review-count">({product.reviews} reviews)</span>
          </div>

          {/* Tabs */}
          <div className="product-tabs">
            {['description', 'specs', 'reviews'].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="tab-content"
            >
              {activeTab === 'description' && (
                <p className="product-description">{product.description}</p>
              )}
              {activeTab === 'specs' && (
                <div className="specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">Type</span>
                    <span className="spec-value">{product.category === 'earbuds' ? 'In-Ear' : 'Over-Ear'}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Connectivity</span>
                    <span className="spec-value">Bluetooth 5.3</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Battery</span>
                    <span className="spec-value">30 Hours</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">ANC</span>
                    <span className="spec-value">Yes</span>
                  </div>
                </div>
              )}
              {activeTab === 'reviews' && (
                <div className="reviews-preview">
                  <div className="review-item">
                    <div className="review-header">
                      <span className="reviewer">Alex M.</span>
                      <div className="stars">{renderStars(5)}</div>
                    </div>
                    <p className="review-text">Amazing sound quality! Best purchase I've made this year.</p>
                  </div>
                  <div className="review-item">
                    <div className="review-header">
                      <span className="reviewer">Sarah K.</span>
                      <div className="stars">{renderStars(4)}</div>
                    </div>
                    <p className="review-text">Great noise cancellation. Very comfortable for long sessions.</p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Color Selection */}
          <div className="color-section">
            <h3 className="color-title">
              Item Color: <span>{product.colorNames[selectedColor]}</span>
            </h3>
            <div className="color-options">
              {product.colors.map((color, i) => (
                <motion.button
                  key={i}
                  className={`color-swatch ${selectedColor === i ? 'selected' : ''}`}
                  style={{ '--swatch-color': color }}
                  onClick={() => setSelectedColor(i)}
                  whileTap={{ scale: 0.9 }}
                >
                  {selectedColor === i && <Check size={14} color={color === '#FFFFFF' || color === '#F8C8DC' ? '#333' : '#fff'} />}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="quantity-section">
            <span className="qty-label">Quantity</span>
            <div className="qty-controls">
              <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus size={16} />
              </button>
              <span className="qty-value">{quantity}</span>
              <button className="qty-btn" onClick={() => setQuantity(quantity + 1)}>
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <motion.button
            className={`add-to-cart-btn ${addedToCart ? 'added' : ''}`}
            onClick={handleAddToCart}
            whileTap={{ scale: 0.97 }}
          >
            <AnimatePresence mode="wait">
              {addedToCart ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="cart-btn-content"
                >
                  <Check size={20} />
                  Added to Cart!
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="cart-btn-content"
                >
                  <ShoppingCart size={20} />
                  Add to cart — ${product.price * quantity}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
