import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { mockProducts, mockTestimonials } from '../data/mockData';
import { Truck, ShieldCheck, Leaf } from 'lucide-react';
import './Home.css';

const Home = () => {
    const featuredProducts = mockProducts.slice(0, 4);
    const newArrivals = mockProducts.filter(p => p.isNew).slice(0, 4);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <h1>Timeless Fashion. Effortless Elegance.</h1>
                    <p>Discover our new collection of premium boutique essentials.</p>
                    <Link to="/shop" className="btn-primary">Shop Collection</Link>
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section section-padding">
                <div className="container">
                    <div className="section-header">
                        <h2>Featured Collection</h2>
                        <Link to="/shop" className="view-all-link">View All</Link>
                    </div>
                    <div className="product-grid">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="features-section section-padding bg-secondary">
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-item">
                            <Leaf size={32} className="feature-icon" />
                            <h3>Quality Fabrics</h3>
                            <p>Sustainably sourced, premium materials that last a lifetime.</p>
                        </div>
                        <div className="feature-item">
                            <ShieldCheck size={32} className="feature-icon" />
                            <h3>Limited Editions</h3>
                            <p>Exclusive designs produced in small batches for uniqueness.</p>
                        </div>
                        <div className="feature-item">
                            <Truck size={32} className="feature-icon" />
                            <h3>Fast Shipping</h3>
                            <p>Complimentary express delivery on all premium orders.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* New Arrivals */}
            <section className="new-arrivals-section section-padding">
                <div className="container">
                    <div className="section-header">
                        <h2>New Arrivals</h2>
                        <Link to="/shop" className="view-all-link">Shop New</Link>
                    </div>
                    <div className="product-grid">
                        {newArrivals.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials-section section-padding bg-secondary">
                <div className="container">
                    <div className="section-header center">
                        <h2>What Our Clients Say</h2>
                    </div>
                    <div className="testimonials-grid">
                        {mockTestimonials.map(testimonial => (
                            <div key={testimonial.id} className="testimonial-card">
                                <div className="stars">
                                    {'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}
                                </div>
                                <p className="testimonial-text">"{testimonial.text}"</p>
                                <p className="testimonial-author">- {testimonial.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Instagram Gallery & Newsletter */}
            <section className="newsletter-section section-padding">
                <div className="container center">
                    <h2>Join the Atelier</h2>
                    <p>Subscribe to receive updates, access to exclusive deals, and more.</p>
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Enter your email address" required />
                        <button type="submit" className="btn-primary">Subscribe</button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Home;
