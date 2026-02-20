import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <h3>Lumé Atelier</h3>
                    <p>Timeless Fashion. Effortless Elegance.</p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <Link to="/shop">Shop</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Lumé Atelier. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
