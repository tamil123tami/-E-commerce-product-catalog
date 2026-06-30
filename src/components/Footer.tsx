import React, { useState } from 'react';
import { Mail, Store, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer>
      <div className="container">
        {/* Features banner inside footer */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '30px', 
            paddingBottom: '50px',
            borderBottom: '1px solid var(--border)',
            marginBottom: '50px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: 'var(--accent)', background: 'var(--accent-glow)', padding: '12px', borderRadius: '12px' }}>
              <Truck size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem' }}>Free Shipping</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>On all orders above $100</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: 'var(--accent)', background: 'var(--accent-glow)', padding: '12px', borderRadius: '12px' }}>
              <RotateCcw size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem' }}>30 Days Return</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Hassle-free easy returns</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: 'var(--accent)', background: 'var(--accent-glow)', padding: '12px', borderRadius: '12px' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 style={{ fontSize: '0.95rem' }}>Secure Payment</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>100% encrypted checkout</p>
            </div>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col">
            <span className="footer-logo">
              <Store size={22} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> AuraShop
            </span>
            <p className="footer-text">
              Elevating your daily lifestyle with our handpicked collection of premium gadgets, apparel, and jewelry. Designed with care, built to last.
            </p>
          </div>

          <div className="footer-col">
            <h3>Shop</h3>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">All Products</a></li>
              <li><a href="#" className="footer-link">Featured Items</a></li>
              <li><a href="#" className="footer-link">Latest Arrival</a></li>
              <li><a href="#" className="footer-link">Special Discounts</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Support</h3>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Help Center</a></li>
              <li><a href="#" className="footer-link">Track Your Order</a></li>
              <li><a href="#" className="footer-link">Returns Policy</a></li>
              <li><a href="#" className="footer-link">Terms & Conditions</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Newsletter</h3>
            <p className="footer-text">Subscribe to receive exclusive deals, early access to new items, and premium tips.</p>
            {subscribed ? (
              <div style={{ color: 'var(--success)', fontWeight: 500, fontSize: '0.9rem' }}>
                🎉 You have successfully subscribed!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ position: 'relative' }}>
                <input 
                  type="email" 
                  className="form-input" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{ paddingRight: '50px' }}
                />
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ 
                    position: 'absolute', 
                    right: '4px', 
                    top: '4px', 
                    bottom: '4px',
                    padding: '0 12px',
                    borderRadius: '8px'
                  }}
                  aria-label="Subscribe"
                >
                  <Mail size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} AuraShop. All rights reserved.</div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#" className="footer-link" style={{ fontSize: '0.85rem' }}>Privacy Policy</a>
            <a href="#" className="footer-link" style={{ fontSize: '0.85rem' }}>Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
