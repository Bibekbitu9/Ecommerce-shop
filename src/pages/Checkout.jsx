import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Lock } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        alert('Demo mode: Your order has been placed successfully!');
        clearCart();
        navigate('/');
    };

    if (cart.length === 0) {
        return (
            <div className="checkout-page empty container">
                <h2>No items to checkout</h2>
                <button className="btn-primary" onClick={() => navigate('/shop')} style={{ marginTop: '2rem' }}>
                    Return to Shop
                </button>
            </div>
        );
    }

    return (
        <div className="checkout-page container">
            <h1 className="checkout-title">Checkout</h1>

            <div className="checkout-layout">
                <div className="checkout-form-section">
                    <form className="checkout-form" onSubmit={handlePlaceOrder}>
                        <div className="form-group-section">
                            <h2>Contact Information</h2>
                            <input type="email" placeholder="Email Address" required />
                        </div>

                        <div className="form-group-section">
                            <h2>Shipping Address</h2>
                            <div className="form-row">
                                <input type="text" placeholder="First Name" required />
                                <input type="text" placeholder="Last Name" required />
                            </div>
                            <input type="text" placeholder="Address" required />
                            <input type="text" placeholder="Apartment, suite, etc. (optional)" />
                            <div className="form-row">
                                <input type="text" placeholder="City" required />
                                <input type="text" placeholder="State/Province" required />
                                <input type="text" placeholder="Postal Code" required />
                            </div>
                            <input type="text" placeholder="Phone Number" required />
                        </div>

                        <div className="form-group-section">
                            <h2>Payment Method</h2>
                            <div className="payment-options">
                                <div className="payment-method selected">
                                    <input type="radio" id="credit" name="payment" defaultChecked />
                                    <label htmlFor="credit">Credit / Debit Card (Demo)</label>
                                </div>
                                {/* Mock card inputs */}
                                <div className="card-mock-inputs">
                                    <input type="text" placeholder="Card Number" required />
                                    <div className="form-row">
                                        <input type="text" placeholder="MM / YY" required />
                                        <input type="password" placeholder="CVV" required />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn-primary place-order-btn">
                            <Lock size={18} /> Place Order
                        </button>
                    </form>
                </div>

                <div className="checkout-summary-section">
                    <div className="summary-card">
                        <h2>Order Summary</h2>
                        <div className="checkout-items">
                            {cart.map(item => (
                                <div key={`${item.id}-${item.size}`} className="checkout-item">
                                    <div className="checkout-item-image">
                                        <img src={item.image} alt={item.name} />
                                        <span className="checkout-item-qty">{item.quantity}</span>
                                    </div>
                                    <div className="checkout-item-info">
                                        <h4>{item.name}</h4>
                                        <p>Size: {item.size}</p>
                                    </div>
                                    <div className="checkout-item-price">
                                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="summary-totals">
                            <div className="tot-row">
                                <span>Subtotal</span>
                                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="tot-row">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="tot-row final">
                                <span>Total</span>
                                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
