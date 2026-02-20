import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        // Defaulting size to M for quick add
        addToCart(product, 'M', 1);
    };

    return (
        <Link to={`/product/${product.id}`} className="product-card">
            <div className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
                {product.isNew && <span className="badge-new">New</span>}
                <div className="product-overlay">
                    <button className="action-btn" title="Add to Wishlist">
                        <Heart size={20} />
                    </button>
                    <button className="action-btn" title="Quick View">
                        <Eye size={20} />
                    </button>
                    <button className="action-btn" title="Quick Add" onClick={handleAddToCart}>
                        <ShoppingBag size={20} />
                    </button>
                </div>
            </div>
            <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-price">₹{product.price.toLocaleString('en-IN')}</p>
            </div>
        </Link>
    );
};

export default ProductCard;
