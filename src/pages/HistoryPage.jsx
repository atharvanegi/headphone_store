import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Eye } from 'lucide-react';
import products from '../data/products';
import BottomNav from '../components/BottomNav';
import './HistoryPage.css';

const historyItems = [
  { productId: 2, viewedAt: '2 min ago' },
  { productId: 1, viewedAt: '15 min ago' },
  { productId: 5, viewedAt: '1 hour ago' },
  { productId: 3, viewedAt: 'Yesterday' },
];

export default function HistoryPage() {
  const navigate = useNavigate();

  return (
    <div className="phone-frame">
      <div className="page-content history-page">
        <div className="history-header">
          <motion.button
            className="back-btn"
            onClick={() => navigate(-1)}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="history-title">Browsing History</h1>
        </div>

        <div className="history-list">
          {historyItems.map((item, i) => {
            const product = products.find((p) => p.id === item.productId);
            if (!product) return null;
            return (
              <motion.div
                key={`${item.productId}-${i}`}
                className="history-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="history-item-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="history-item-info">
                  <h3>{product.name}</h3>
                  <span className="history-brand">{product.brand}</span>
                  <span className="history-price">${product.price}</span>
                </div>
                <div className="history-meta">
                  <Clock size={12} />
                  <span>{item.viewedAt}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
