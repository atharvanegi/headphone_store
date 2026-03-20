import { useNavigate } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCart } from '../data/CartContext';
import './ProductCard.css';

export default function ProductCard({ product, index = 0 }) {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useCart();
  const isFav = favorites.includes(product.id);

  return (
    <div
      className="product-card animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <button
        className={`fav-btn ${isFav ? 'active' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(product.id);
        }}
      >
        <Heart size={18} fill={isFav ? 'var(--red-primary)' : 'none'} />
      </button>

      <div className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="product-card-info">
        <h3 className="product-card-name">{product.name}</h3>
        <div className="product-card-pricing">
          {product.originalPrice > product.price && (
            <span className="original-price">${product.originalPrice}</span>
          )}
          <span className="current-price">${product.price}</span>
        </div>
      </div>
    </div>
  );
}
