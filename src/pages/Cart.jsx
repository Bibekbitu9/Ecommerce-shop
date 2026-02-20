import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowRight } from 'lucide-react';
import './Cart.css';

const Cart = () => {
    const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        navigate('/checkout');
    };

    if (cart.length === 0) {
        return (
            <div className="cart-page empty container">
                <h2>Your Shopping Cart is Empty</h2>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/shop" className="btn-primary" style={{ marginTop: '2rem' }}>
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-page container">
            <h1 className="cart-title">Shopping Cart</h1>

            <div className="cart-layout">
                <div className="cart-items-list">
                    <div className="cart-list-header">
                        <span>Product</span>
                        <span>Quantity</span>
                        <span>Total</span>
                    </div>

                    {cart.map(item => (
                        <div key={`${item.id}-${item.size}`} className="cart-item">
                            <div className="item-details">
                                <Link to={`/product/${item.id}`} className="item-image">
                                    <img src={item.image} alt={item.name} />
                                </Link>
                                <div className="item-info">
                                    <h3><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                                    <p className="item-price">₹{item.price.toLocaleString('en-IN')}</p>
                                    <p className="item-size">Size: {item.size}</p>
                                </div>
                            </div>

                            <div className="item-quantity">
                                <div className="qty-controls small">
                                    <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}>-</button>
                                    <input type="number" value={item.quantity} readOnly />
                                    <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}>+</button>
                                </div>
                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromCart(item.id, item.size)}
                                    title="Remove item"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <div className="item-total">
                                ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>Complimentary</span>
                    </div>
                    <div className="summary-divider"></div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>

                    <button className="btn-primary checkout-btn" onClick={handleCheckout}>
                        Proceed to Checkout <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
