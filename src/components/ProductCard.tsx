import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '../types';
import { useApp } from '../context/AppContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useApp();

  const discountAmount = product.discountPrice ? product.price - product.discountPrice : 0;
  const discountPercent = discountAmount ? Math.round((discountAmount / product.price) * 100) : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <article className="product-card glass">
      {discountPercent > 0 && (
        <span className="badge badge-danger product-card-badge">
          -{discountPercent}% OFF
        </span>
      )}
      
      <Link to={`/product/${product.id}`} className="product-card-image-wrapper">
        <img 
          src={product.image} 
          alt={product.title} 
          className="product-card-image"
          loading="lazy"
        />
      </Link>

      <div className="product-card-content">
        <span className="product-card-category">{product.category}</span>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="product-card-title">{product.title}</h3>
        </Link>

        <div className="product-card-rating">
          <div className="rating-stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                size={14} 
                fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} 
                stroke="currentColor"
              />
            ))}
          </div>
          <span>({product.rating.toFixed(1)})</span>
        </div>

        <div className="product-card-footer">
          <div className="product-card-price-container">
            {product.discountPrice ? (
              <>
                <span className="product-card-price">${product.discountPrice.toFixed(2)}</span>
                <span className="product-card-discount-price">${product.price.toFixed(2)}</span>
              </>
            ) : (
              <span className="product-card-price">${product.price.toFixed(2)}</span>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <Link 
              to={`/product/${product.id}`} 
              className="btn btn-secondary btn-icon"
              style={{ width: '36px', height: '36px' }}
              title="View Details"
            >
              <Eye size={16} />
            </Link>
            <button 
              onClick={handleQuickAdd} 
              className="btn btn-primary btn-icon"
              style={{ width: '36px', height: '36px' }}
              title="Add to Cart"
              disabled={product.stock <= 0}
            >
              <ShoppingBag size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
