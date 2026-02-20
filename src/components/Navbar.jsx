import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const { cartItemCount } = useCart();

    return (
        <header className="navbar">
            <div className="navbar-container">
                <Link to="/" className="brand-logo">Lumé Atelier</Link>
                <nav className="nav-links">
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                    <Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''}>Shop</Link>
                    <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
                    <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
                </nav>
                <div className="nav-actions">
                    <Link to="/cart" className="cart-icon">
                        <ShoppingCart />
                        {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
