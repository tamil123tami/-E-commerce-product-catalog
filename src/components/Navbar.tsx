import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Sun, Moon, Store } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  onCartToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCartToggle }) => {
  const { theme, toggleTheme, cart } = useApp();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="navbar glass">
      <div className="container navbar-container">
        <Link to="/" className="logo">
          <Store size={28} />
          <span>AuraShop</span>
        </Link>

        <nav className="nav-links">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Catalog
          </NavLink>
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            Dashboard
          </NavLink>
        </nav>

        <div className="nav-actions">
          <button 
            onClick={toggleTheme} 
            className="btn btn-ghost btn-icon"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <button 
            onClick={onCartToggle} 
            className="btn btn-ghost btn-icon cart-icon-btn"
            aria-label="Open Cart"
          >
            <ShoppingBag size={20} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};
