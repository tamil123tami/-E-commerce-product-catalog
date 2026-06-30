import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, updateCartQuantity, removeFromCart, discountPercentage } = useApp();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const totalBeforeDiscount = cart.reduce(
    (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
    0
  );
  const discountAmount = totalBeforeDiscount * (discountPercentage / 100);
  const finalTotal = totalBeforeDiscount - discountAmount;

  const handleCheckoutClick = () => {
    onClose();
    navigate('/checkout');
  };

  const handleViewCartClick = () => {
    onClose();
    navigate('/cart');
  };

  return (
    <>
      <div className="cart-overlay" onClick={onClose}></div>
      <div className="cart-drawer">
        <div className="cart-drawer-header">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={24} /> Shopping Cart
          </h2>
          <button onClick={onClose} className="btn btn-ghost btn-icon" aria-label="Close Cart">
            <X size={20} />
          </button>
        </div>

        <div className="cart-drawer-items">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: '100px', color: 'var(--text-secondary)' }}>
              <ShoppingBag size={64} style={{ margin: '0 auto 20px', strokeWidth: 1.2, color: 'var(--text-muted)' }} />
              <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>Your cart is empty</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '8px' }}>Add some products to get started!</p>
              <button onClick={onClose} className="btn btn-primary" style={{ marginTop: '24px' }}>
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`} className="cart-item">
                <div className="cart-item-image-wrapper">
                  <img src={item.product.image} alt={item.product.title} className="cart-item-image" />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.product.title}</h3>
                  <div className="cart-item-meta">
                    {item.selectedSize && `Size: ${item.selectedSize}`}
                    {item.selectedSize && item.selectedColor && ' | '}
                    {item.selectedColor && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        Color:{' '}
                        <span
                          style={{
                            display: 'inline-block',
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            backgroundColor: item.selectedColor,
                            border: '1px solid var(--border)'
                          }}
                        ></span>
                      </span>
                    )}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="qty-selector" style={{ transform: 'scale(0.85)', transformOrigin: 'left center' }}>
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
                    <span className="cart-item-price">
                      ${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                  className="btn btn-ghost btn-icon"
                  style={{ color: 'var(--danger)' }}
                  aria-label="Remove Item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span style={{ fontWeight: 600 }}>${totalBeforeDiscount.toFixed(2)}</span>
            </div>
            {discountPercentage > 0 && (
              <div className="cart-summary-row" style={{ color: 'var(--success)' }}>
                <span>Discount ({discountPercentage}%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="cart-summary-row" style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              <span>Shipping & Taxes</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="cart-total-row">
              <span>Total</span>
              <span>${finalTotal.toFixed(2)}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '24px' }}>
              <button onClick={handleCheckoutClick} className="btn btn-primary" style={{ width: '100%' }}>
                Proceed to Checkout <ArrowRight size={18} />
              </button>
              <button onClick={handleViewCartClick} className="btn btn-secondary" style={{ width: '100%' }}>
                View Shopping Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
