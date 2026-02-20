import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { mockProducts, mockTestimonials } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { ChevronRight, ArrowLeft, Star, ShoppingBag, ShieldCheck, RefreshCw } from 'lucide-react';
import './ProductDetail.css';

const SIZES = ['S', 'M', 'L', 'XL'];

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('M');
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        window.scrollTo(0, 0);
        const foundProduct = mockProducts.find(p => p.id === id);
        if (foundProduct) {
            setProduct(foundProduct);
        }
    }, [id]);

    if (!product) {
        return (
            <div className="product-not-found container">
                <h2>Product not found</h2>
                <Link to="/shop" className="btn-primary">Return to Shop</Link>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, selectedSize, quantity);
        // Optional: Could open a cart drawer or show a success message here
        navigate('/cart');
    };

    const decreaseQuantity = () => {
        if (quantity > 1) setQuantity(q => q - 1);
    };

    const increaseQuantity = () => {
        setQuantity(q => q + 1);
    };

    return (
        <div className="product-detail-page bg-secondary">
            <div className="container">
                {/* Breadcrumb */}
                <div className="breadcrumb">
                    <button onClick={() => navigate(-1)} className="back-btn">
                        <ArrowLeft size={16} /> Back
                    </button>
                    <span className="breadcrumb-path">
                        <Link to="/">Home</Link> <ChevronRight size={14} />
                        <Link to="/shop">Shop</Link> <ChevronRight size={14} />
                        <span className="current">{product.name}</span>
                    </span>
                </div>

                <div className="product-main">
                    {/* Image Gallery */}
                    <div className="product-gallery">
                        <div className="main-image-placeholder">
                            <img src={product.image} alt={product.name} />
                        </div>
                        {/* Mock thumbnails */}
                        <div className="thumbnails">
                            <div className="thumb active"><img src={product.image} alt="thumb" /></div>
                            <div className="thumb"><img src={product.image} alt="thumb" style={{ filter: 'brightness(0.9)' }} /></div>
                            <div className="thumb"><img src={product.image} alt="thumb" style={{ filter: 'grayscale(0.5)' }} /></div>
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="product-info-section">
                        <div className="product-badges">
                            {product.isNew && <span className="badge new">New Arrival</span>}
                            <span className="badge category">{product.category}</span>
                        </div>

                        <h1 className="product-title-large">{product.name}</h1>
                        <p className="product-price-large">₹{product.price.toLocaleString('en-IN')}</p>

                        <div className="product-rating">
                            <div className="stars">
                                <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                                <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                                <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                                <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                                <Star size={16} fill="var(--color-accent)" color="var(--color-accent)" />
                            </div>
                            <span>({mockTestimonials.length} Reviews)</span>
                        </div>

                        <p className="product-short-desc">
                            Experience the ultimate blend of lightweight comfort and sophisticated style. Designed for the modern wardrobe with impeccable attention to detail.
                        </p>

                        {/* Selectors */}
                        <div className="selectors">
                            <div className="size-selector">
                                <div className="selector-header">
                                    <span>Size</span>
                                    <button className="size-guide">Size Guide</button>
                                </div>
                                <div className="size-options">
                                    {SIZES.map(size => (
                                        <button
                                            key={size}
                                            className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                                            onClick={() => setSelectedSize(size)}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="quantity-selector">
                                <span>Quantity</span>
                                <div className="qty-controls">
                                    <button onClick={decreaseQuantity}>-</button>
                                    <input type="number" value={quantity} readOnly />
                                    <button onClick={increaseQuantity}>+</button>
                                </div>
                            </div>
                        </div>

                        <button className="btn-primary add-to-cart-btn" onClick={handleAddToCart}>
                            <ShoppingBag size={20} />
                            Add to Cart
                        </button>

                        <div className="product-perks">
                            <div className="perk">
                                <ShieldCheck size={20} />
                                <span>1 Year Warranty</span>
                            </div>
                            <div className="perk">
                                <RefreshCw size={20} />
                                <span>30-Day Returns</span>
                            </div>
                        </div>

                        {/* Accordion Tabs */}
                        <div className="product-tabs">
                            <div className="tab-headers">
                                <button
                                    className={activeTab === 'description' ? 'active' : ''}
                                    onClick={() => setActiveTab('description')}
                                >
                                    Description
                                </button>
                                <button
                                    className={activeTab === 'details' ? 'active' : ''}
                                    onClick={() => setActiveTab('details')}
                                >
                                    Fabric & Care
                                </button>
                                <button
                                    className={activeTab === 'reviews' ? 'active' : ''}
                                    onClick={() => setActiveTab('reviews')}
                                >
                                    Reviews
                                </button>
                            </div>
                            <div className="tab-content">
                                {activeTab === 'description' && (
                                    <p>Enhance your everyday elegance with this meticulously crafted piece. Designed to offer a flattering silhouette, it transitions seamlessly from day wear to evening sophistication. The minimalist aesthetic ensures it pairs perfectly with your favorite accessories.</p>
                                )}
                                {activeTab === 'details' && (
                                    <ul className="details-list">
                                        <li>100% Premium materials</li>
                                        <li>Ethically manufactured</li>
                                        <li>Dry clean only recommended</li>
                                        <li>Do not bleach or tumble dry</li>
                                        <li>Cool iron if needed</li>
                                    </ul>
                                )}
                                {activeTab === 'reviews' && (
                                    <div className="reviews-list">
                                        {mockTestimonials.slice(0, 2).map(r => (
                                            <div key={r.id} className="review-item">
                                                <strong>{r.name}</strong>
                                                <div className="stars mini">
                                                    {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                                                </div>
                                                <p>{r.text}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
