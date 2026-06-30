import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingBag, Check, Shield, Truck, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ReviewList } from '../components/ReviewList';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart } = useApp();
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Find product by id
  const product = useMemo(() => {
    return products.find(p => p.id === id);
  }, [products, id]);

  // Determine options based on product category
  const availableColors = useMemo(() => {
    if (!product) return [];
    if (product.category === 'Electronics') {
      return [
        { name: 'Matte Black', hex: '#1a1a1a' },
        { name: 'Silver Slate', hex: '#cbd5e1' },
        { name: 'Deep Sea Blue', hex: '#1e3a8a' }
      ];
    }
    if (product.category === 'Accessories') {
      return [
        { name: 'Obsidian Black', hex: '#0f172a' },
        { name: 'Cognac Leather', hex: '#7c2d12' }
      ];
    }
    if (product.category === 'Fashion') {
      return [
        { name: 'Merino Charcoal', hex: '#334155' },
        { name: 'Camel Tan', hex: '#b45309' },
        { name: 'Cloud White', hex: '#f8fafc' }
      ];
    }
    return [];
  }, [product]);

  const availableSizes = useMemo(() => {
    if (!product) return [];
    if (product.category === 'Fashion') {
      if (product.title.toLowerCase().includes('sneaker')) {
        return ['8', '9', '10', '11'];
      }
      return ['S', 'M', 'L', 'XL'];
    }
    return [];
  }, [product]);

  const [selectedColor, setSelectedColor] = useState(() => {
    return availableColors[0]?.name || '';
  });

  const [selectedSize, setSelectedSize] = useState(() => {
    return availableSizes[0] || '';
  });

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 24px' }}>
        <h2>Product Not Found</h2>
        <p style={{ marginTop: '10px', color: 'var(--text-secondary)' }}>
          The product you are looking for does not exist or has been removed.
        </p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '24px' }}>
          Back to Catalog
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, qty, selectedSize || undefined, selectedColor || undefined);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="container" style={{ paddingBottom: '80px', paddingTop: '20px' }}>
      <Link 
        to="/" 
        className="btn btn-ghost" 
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '30px' }}
      >
        <ArrowLeft size={16} /> Back to Catalog
      </Link>

      <div className="detail-layout">
        {/* Gallery */}
        <div className="detail-gallery">
          <img src={product.image} alt={product.title} className="detail-image" />
        </div>

        {/* Info Column */}
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>

          <div className="detail-rating">
            <div className="rating-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  size={18} 
                  fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} 
                  stroke="currentColor"
                />
              ))}
            </div>
            <span style={{ fontWeight: 600 }}>{product.rating.toFixed(1)}</span>
            <span style={{ color: 'var(--text-muted)' }}>• {product.reviews.length} reviews</span>
          </div>

          <div className="detail-price-box">
            {product.discountPrice ? (
              <>
                <span className="detail-price">${product.discountPrice.toFixed(2)}</span>
                <span className="detail-discount">${product.price.toFixed(2)}</span>
              </>
            ) : (
              <span className="detail-price">${product.price.toFixed(2)}</span>
            )}
          </div>

          <p className="detail-description">{product.description}</p>

          {/* Color Selector */}
          {availableColors.length > 0 && (
            <div className="product-options">
              <h4 className="option-title">Color: {selectedColor}</h4>
              <div className="color-options">
                {availableColors.map((color) => (
                  <button
                    key={color.name}
                    className={`color-dot ${selectedColor === color.name ? 'active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                    aria-label={`Select color ${color.name}`}
                  >
                    {selectedColor === color.name && (
                      <Check size={14} style={{ color: color.hex === '#f8fafc' ? 'black' : 'white' }} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {availableSizes.length > 0 && (
            <div className="product-options">
              <h4 className="option-title">Size: {selectedSize}</h4>
              <div className="size-options">
                {availableSizes.map((size) => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="detail-actions">
            <div className="qty-selector">
              <button 
                onClick={() => setQty(q => Math.max(1, q - 1))} 
                className="qty-btn"
                disabled={product.stock <= 0}
                aria-label="Decrease Quantity"
              >
                -
              </button>
              <span className="qty-value">{qty}</span>
              <button 
                onClick={() => setQty(q => Math.min(product.stock, q + 1))} 
                className="qty-btn"
                disabled={product.stock <= 0}
                aria-label="Increase Quantity"
              >
                +
              </button>
            </div>

            <button 
              onClick={handleAddToCart}
              className="btn btn-primary" 
              style={{ flexGrow: 1 }}
              disabled={product.stock <= 0}
            >
              {product.stock <= 0 ? (
                'Out of Stock'
              ) : addedFeedback ? (
                <>
                  <Check size={18} /> Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Add to Cart
                </>
              )}
            </button>
          </div>

          {/* Stock Level Indicator */}
          <div className="stock-status">
            {product.stock <= 0 ? (
              <span style={{ color: 'var(--danger)' }}>● Out of Stock</span>
            ) : product.stock < 10 ? (
              <span style={{ color: 'var(--warning)' }}>⚠️ Low Stock: Only {product.stock} left in stock</span>
            ) : (
              <span style={{ color: 'var(--success)' }}>● In Stock: {product.stock} available</span>
            )}
          </div>

          {/* Info Trust Badges */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)', 
              gap: '16px', 
              marginTop: '40px',
              paddingTop: '20px',
              borderTop: '1px solid var(--border)',
              textAlign: 'center',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)'
            }}
          >
            <div>
              <Shield size={18} style={{ margin: '0 auto 8px', color: 'var(--accent)' }} />
              <div>1 Year Warranty</div>
            </div>
            <div>
              <Truck size={18} style={{ margin: '0 auto 8px', color: 'var(--accent)' }} />
              <div>Free Delivery</div>
            </div>
            <div>
              <RefreshCw size={18} style={{ margin: '0 auto 8px', color: 'var(--accent)' }} />
              <div>30-Day Returns</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews component */}
      <ReviewList productId={product.id} reviews={product.reviews} />
    </div>
  );
};
