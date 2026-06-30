import React, { Suspense, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

// Lazy-loaded pages for bundle size optimization
const Catalog = React.lazy(() => import('./pages/Catalog').then(module => ({ default: module.Catalog })));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail').then(module => ({ default: module.ProductDetail })));
const Cart = React.lazy(() => import('./pages/Cart').then(module => ({ default: module.Cart })));
const Checkout = React.lazy(() => import('./pages/Checkout').then(module => ({ default: module.Checkout })));
const Dashboard = React.lazy(() => import('./pages/Dashboard').then(module => ({ default: module.Dashboard })));

// Loading fallback component
const PageLoader: React.FC = () => (
  <div 
    style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '60vh',
      gap: '16px'
    }}
  >
    <div 
      className="loader" 
      style={{
        width: '40px',
        height: '40px',
        border: '3px solid var(--border)',
        borderTopColor: 'var(--accent)',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}
    ></div>
    <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
    <p style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.95rem' }}>
      Loading Page...
    </p>
  </div>
);

export const App: React.FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <AppProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar onCartToggle={() => setIsCartOpen(prev => !prev)} />
          
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

          <main style={{ flexGrow: 1 }}>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Catalog />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route 
                  path="*" 
                  element={
                    <div className="container" style={{ textAlign: 'center', padding: '100px 24px' }}>
                      <h2>404 Page Not Found</h2>
                      <p style={{ marginTop: '10px', color: 'var(--text-secondary)' }}>The page you are looking for does not exist.</p>
                      <a href="/" className="btn btn-primary" style={{ marginTop: '24px' }}>Back to Home</a>
                    </div>
                  } 
                />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
