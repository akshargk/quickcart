import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

function Header({
  cartItemCount,
  onCartClick,
  searchTerm,
  onSearchChange,
}) {
  const categories = [
    'Electronics',
    'Accessories',
    'Home',
    'Sports',
  ];

  return (
    <header className="header">
      <div className="header-container">

        {/* Logo + Cart */}
        <div className="header-content">
          <div>
            <Link to="/" className="header-logo">
              <h1 className="header-title">🛒 QuickCart</h1>
            </Link>

            <p className="header-subtitle">
              Your one-stop shop for everything
            </p>
          </div>

          <button
            className="cart-icon-btn"
            onClick={onCartClick}
          >
            🛒
            {cartItemCount > 0 && (
              <span className="cart-badge">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="header-nav">
          <Link to="/" className="nav-link">
            Home
          </Link>

          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${category}`}
              className="nav-link"
            >
              {category}
            </Link>
          ))}

          <Link to="/cart" className="nav-link">
            Cart
          </Link>
        </nav>

        {/* Search */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) =>
              onSearchChange(e.target.value)
            }
            className="search-input"
          />
        </div>

      </div>
    </header>
  );
}

export default Header;