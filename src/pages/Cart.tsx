import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Percent } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Cart: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, promoCode, discountPercentage, applyPromoCode } = useApp();
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState(false);
  const [promoSuccess, setPromoSuccess] = useState(false);
  const navigate = useNavigate();

  const totalBeforeDiscount = cart.reduce(
    (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
    0
  );
  const discountAmount = totalBeforeDiscount * (discountPercentage / 100);
  const shipping = totalBeforeDiscount > 100 || totalBeforeDiscount === 0 ? 0 : 9.99;
  const estimatedTax = totalBeforeDiscount * 0.08; // 8% tax
  const finalTotal = totalBeforeDiscount - discountAmount + shipping + estimatedTax;

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    const success = applyPromoCode(promoInput);
    if (success) {
      setPromoSuccess(true);
      setPromoError(false);
    } else {
      setPromoError(true);
      setPromoSuccess(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 24px' }}>
        <ShoppingBag size={80} style={{ margin: '0 auto 20px', color: 'var(--text-muted)' }} />
        <h2>Your Shopping Cart is Empty</h2>
        <p style={{ marginTop: '10px', color: 'var(--text-secondary)' }}>
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '24px' }}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      <h1 style={{ margin: '40px 0 20px' }}>Shopping Cart</h1>

      <div className="cart-page-layout">
        {/* Items List */}
        <div className="cart-table-card glass">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {cart.map((item, index) => {
              const itemPrice = item.product.discountPrice || item.product.price;
              return (
                <div 
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${index}`}
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '80px 1fr auto auto', 
                    gap: '20px',
                    alignItems: 'center',
                    paddingBottom: '24px',
                    borderBottom: index < cart.length - 1 ? '1px solid var(--border)' : 'none'
                  }}
                >
                  {/* Product Image */}
                  <div className="cart-item-image-wrapper">
                    <img src={item.product.image} alt={item.product.title} className="cart-item-image" />
                  </div>

                  {/* Title & Options */}
                  <div>
                    <Link to={`/product/${item.product.id}`} style={{ fontWeight: 600, fontSize: '1.05rem' }}>
                      {item.product.title}
                    </Link>
                    <div className="cart-item-meta" style={{ marginTop: '4px' }}>
                      {item.selectedSize && `Size: ${item.selectedSize}`}
                      {item.selectedSize && item.selectedColor && ' | '}
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="qty-selector">
                    <button 
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                      className="qty-btn"
                      aria-label="Decrease Quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                      className="qty-btn"
                      aria-label="Increase Quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Price & Remove */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ textAlign: 'right', minWidth: '80px' }}>
                      <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                        ${(itemPrice * item.quantity).toFixed(2)}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        ${itemPrice.toFixed(2)} each
                      </div>
                    </div>

                    <button 
                      onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                      className="btn btn-ghost btn-icon"
                      style={{ color: 'var(--danger)' }}
                      aria-label="Remove Item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar Summary */}
        <div className="cart-summary-card glass">
          <h2 style={{ marginBottom: '24px', fontSize: '1.4rem' }}>Order Summary</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>${totalBeforeDiscount.toFixed(2)}</span>
            </div>

            {/* Promo Code Input */}
            <form onSubmit={handlePromoSubmit} className="promo-code-box">
              <input 
                type="text" 
                placeholder="Promo Code (SAVE20)" 
                className="form-input"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                style={{ textTransform: 'uppercase' }}
                disabled={discountPercentage > 0}
              />
              <button 
                type="submit" 
                className="btn btn-secondary"
                disabled={discountPercentage > 0}
              >
                Apply
              </button>
            </form>

            {promoError && (
              <p style={{ color: 'var(--danger)', fontSize: '0.85rem', marginTop: '-12px' }}>
                Invalid promo code. Try "SAVE20".
              </p>
            )}
            
            {promoSuccess || discountPercentage > 0 ? (
              <div 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  color: 'var(--success)', 
                  backgroundColor: 'var(--success-glow)',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  marginTop: '-12px',
                  fontWeight: 500
                }}
              >
                <Percent size={14} />
                <span>Code <strong>{promoCode || 'SAVE20'}</strong> applied (20% off)</span>
              </div>
            ) : null}

            {discountPercentage > 0 && (
              <div className="cart-summary-row" style={{ color: 'var(--success)' }}>
                <span>Discount (20%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="cart-summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
            </div>

            <div className="cart-summary-row">
              <span>Estimated Tax</span>
              <span>${estimatedTax.toFixed(2)}</span>
            </div>

            <div className="cart-total-row">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="btn btn-primary" 
              style={{ width: '100%', marginTop: '16px' }}
            >
              Checkout Order <ArrowRight size={18} />
            </button>

            <Link to="/" style={{ textAlign: 'center', display: 'block', fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
              Or Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
