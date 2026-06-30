import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, CheckCircle2, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ShippingDetails } from '../types';

export const Checkout: React.FC = () => {
  const { cart, checkout, discountPercentage } = useApp();

  // Form states
  const [shipping, setShipping] = useState<ShippingDetails>({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: ''
  });

  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Page status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<any>(null);

  const totalBeforeDiscount = cart.reduce(
    (sum, item) => sum + (item.product.discountPrice || item.product.price) * item.quantity,
    0
  );
  const discountAmount = totalBeforeDiscount * (discountPercentage / 100);
  const shippingCost = totalBeforeDiscount > 100 ? 0 : 9.99;
  const estimatedTax = totalBeforeDiscount * 0.08;
  const finalTotal = totalBeforeDiscount - discountAmount + shippingCost + estimatedTax;

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').substring(0, 16);
    // Format card number with spaces every 4 digits
    const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 2) {
      val = `${val.substring(0, 2)}/${val.substring(2)}`;
    }
    setCardExpiry(val);
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').substring(0, 3);
    setCardCvv(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const order = checkout(shipping);
      setPlacedOrder(order);
      setIsSubmitting(false);
    }, 2000);
  };

  // Render receipt page if order placed
  if (placedOrder) {
    return (
      <div className="container" style={{ paddingBottom: '80px' }}>
        <div className="success-card glass">
          <div className="success-icon">
            <CheckCircle2 size={44} />
          </div>
          <h1 style={{ marginBottom: '12px' }}>Order Placed Successfully!</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Thank you for shopping with us. Your order has been registered and is being processed.
          </p>

          <div 
            style={{ 
              textAlign: 'left', 
              backgroundColor: 'var(--bg-tertiary)', 
              padding: '24px', 
              borderRadius: '12px',
              marginBottom: '32px',
              border: '1px solid var(--border)'
            }}
          >
            <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '12px', marginBottom: '16px' }}>
              Receipt Details
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.95rem' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Order ID:</span>
                <div style={{ fontWeight: 600 }}>{placedOrder.id}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Date:</span>
                <div style={{ fontWeight: 600 }}>{placedOrder.date}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Deliver to:</span>
                <div style={{ fontWeight: 600 }}>{placedOrder.shippingDetails.name}</div>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Shipping Address:</span>
                <div style={{ fontWeight: 600 }}>
                  {placedOrder.shippingDetails.address}, {placedOrder.shippingDetails.city} - {placedOrder.shippingDetails.zipCode}
                </div>
              </div>
              <div style={{ gridColumn: 'span 2', borderTop: '1px solid var(--border)', paddingTop: '12px', marginTop: '4px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Amount Paid:</span>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent)' }}>
                  ${placedOrder.total.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Link to="/" className="btn btn-primary">
              Continue Shopping
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 24px' }}>
        <ShoppingBag size={80} style={{ margin: '0 auto 20px', color: 'var(--text-muted)' }} />
        <h2>Your Cart is Empty</h2>
        <p style={{ marginTop: '10px', color: 'var(--text-secondary)' }}>
          You must add items to your cart before checking out.
        </p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '24px' }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: '80px' }}>
      <h1 style={{ margin: '40px 0 20px' }}>Checkout</h1>

      <form onSubmit={handleSubmit} className="checkout-layout">
        {/* Left Column: Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {/* Shipping Form */}
          <div className="glass" style={{ padding: '30px', borderRadius: '16px' }}>
            <h2 style={{ marginBottom: '20px', fontSize: '1.4rem' }}>Shipping Address</h2>
            
            <div className="form-group">
              <label className="form-label" htmlFor="ship-name">Full Name</label>
              <input 
                type="text" 
                id="ship-name"
                className="form-input" 
                placeholder="Jane Doe" 
                value={shipping.name}
                onChange={(e) => setShipping(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="ship-email">Email Address</label>
              <input 
                type="email" 
                id="ship-email"
                className="form-input" 
                placeholder="jane.doe@example.com" 
                value={shipping.email}
                onChange={(e) => setShipping(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="ship-address">Street Address</label>
              <input 
                type="text" 
                id="ship-address"
                className="form-input" 
                placeholder="123 Luxury Ave" 
                value={shipping.address}
                onChange={(e) => setShipping(prev => ({ ...prev, address: e.target.value }))}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="ship-city">City</label>
                <input 
                  type="text" 
                  id="ship-city"
                  className="form-input" 
                  placeholder="New York" 
                  value={shipping.city}
                  onChange={(e) => setShipping(prev => ({ ...prev, city: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="ship-zip">Zip Code</label>
                <input 
                  type="text" 
                  id="ship-zip"
                  className="form-input" 
                  placeholder="10001" 
                  value={shipping.zipCode}
                  onChange={(e) => setShipping(prev => ({ ...prev, zipCode: e.target.value }))}
                  required
                />
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="glass" style={{ padding: '30px', borderRadius: '16px' }}>
            <h2 style={{ marginBottom: '20px', fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CreditCard size={22} style={{ color: 'var(--accent)' }} /> Payment Details
            </h2>

            <div className="form-group">
              <label className="form-label" htmlFor="card-owner">Name on Card</label>
              <input 
                type="text" 
                id="card-owner"
                className="form-input" 
                placeholder="Jane Doe" 
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="card-num">Card Number</label>
              <input 
                type="text" 
                id="card-num"
                className="form-input" 
                placeholder="0000 0000 0000 0000" 
                value={cardNumber}
                onChange={handleCardNumberChange}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="card-exp">Expiration Date</label>
                <input 
                  type="text" 
                  id="card-exp"
                  className="form-input" 
                  placeholder="MM/YY" 
                  value={cardExpiry}
                  onChange={handleExpiryChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="card-cvv">Security Code (CVV)</label>
                <input 
                  type="password" 
                  id="card-cvv"
                  className="form-input" 
                  placeholder="•••" 
                  value={cardCvv}
                  onChange={handleCvvChange}
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Summary Box */}
        <div>
          <div className="glass" style={{ padding: '30px', borderRadius: '16px', position: 'sticky', top: '100px' }}>
            <h2 style={{ marginBottom: '24px', fontSize: '1.4rem' }}>Your Order</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              {cart.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifySelf: 'stretch', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                  <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '70%' }}>
                    <span style={{ fontWeight: 600 }}>{item.quantity}x</span> {item.product.title}
                  </div>
                  <span style={{ fontWeight: 600 }}>
                    ${((item.product.discountPrice || item.product.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="cart-summary-row" style={{ fontSize: '0.9rem' }}>
                <span>Subtotal</span>
                <span>${totalBeforeDiscount.toFixed(2)}</span>
              </div>
              {discountPercentage > 0 && (
                <div className="cart-summary-row" style={{ color: 'var(--success)', fontSize: '0.9rem' }}>
                  <span>Discount ({discountPercentage}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="cart-summary-row" style={{ fontSize: '0.9rem' }}>
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="cart-summary-row" style={{ fontSize: '0.9rem' }}>
                <span>Estimated Tax</span>
                <span>${estimatedTax.toFixed(2)}</span>
              </div>
              <div className="cart-total-row" style={{ marginTop: '8px', paddingTop: '16px', fontSize: '1.3rem' }}>
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', marginTop: '24px' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                'Processing Order...'
              ) : (
                <>
                  Pay ${finalTotal.toFixed(2)} <ArrowRight size={18} />
                </>
              )}
            </button>

            <div 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '8px', 
                marginTop: '16px',
                fontSize: '0.8rem',
                color: 'var(--text-muted)'
              }}
            >
              <ShieldCheck size={16} />
              <span>Payments are encrypted and secured.</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
