import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../data/CartContext';
import BottomNav from '../components/BottomNav';
import './CartPage.css';

export default function CartPage() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

  return (
    <div className="phone-frame">
      <div className="page-content cart-page">
        {/* Header */}
        <div className="cart-header">
          <motion.button
            className="back-btn"
            onClick={() => navigate(-1)}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="cart-title">My Cart</h1>
          {items.length > 0 && (
            <button className="clear-btn" onClick={clearCart}>
              Clear
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <motion.div
            className="empty-cart"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="empty-icon">
              <ShoppingBag size={48} strokeWidth={1.2} />
            </div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any items yet.</p>
            <button className="btn-primary" onClick={() => navigate('/home')}>
              Browse Products
            </button>
          </motion.div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="cart-items">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={`${item.id}-${item.selectedColor}`}
                    className="cart-item"
                    layout
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0, padding: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className="cart-item-image"
                      onClick={() => navigate(`/product/${item.id}`)}
                    >
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="cart-item-details">
                      <div className="cart-item-top">
                        <div>
                          <h3 className="cart-item-name">{item.name}</h3>
                          <span className="cart-item-color">{item.selectedColor}</span>
                        </div>
                        <button
                          className="remove-btn"
                          onClick={() => removeFromCart(item.id, item.selectedColor)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="cart-item-bottom">
                        <span className="cart-item-price">${item.price * item.quantity}</span>
                        <div className="cart-qty-controls">
                          <button
                            className="cart-qty-btn"
                            onClick={() =>
                              updateQuantity(item.id, item.selectedColor, item.quantity - 1)
                            }
                          >
                            <Minus size={14} />
                          </button>
                          <span className="cart-qty-value">{item.quantity}</span>
                          <button
                            className="cart-qty-btn"
                            onClick={() =>
                              updateQuantity(item.id, item.selectedColor, item.quantity + 1)
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <motion.div
              className="order-summary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className="free-shipping">Free</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <button className="btn-primary checkout-btn">
                Proceed to Checkout
              </button>
            </motion.div>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
