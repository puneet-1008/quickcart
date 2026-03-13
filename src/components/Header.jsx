 import React from 'react';
import '../styles/Header.css';

function Header({ cartItemCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">🛒 QuickCart</h1>
        <button className="cart-icon-btn" onClick={onCartClick}>
          🛒
          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
