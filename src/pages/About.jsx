import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="about-hero">
                <div className="container">
                    <h1>Our Story</h1>
                    <p>Redefining modern luxury with purpose and passion.</p>
                </div>
            </div>

            <div className="container about-content section-padding">
                <div className="about-grid">
                    <div className="about-text">
                        <h2>The Lumé Atelier Vision</h2>
                        <p>Founded in 2024, Lumé Atelier was born out of a desire to create a wardrobe that empowers women to feel confident, elegant, and effortlessly stylish in their everyday lives.</p>
                        <p>We believe that fashion should be a harmonious blend of aesthetics and ethics. Our collections are thoughtfully designed to stand the test of time, resisting the fleeting nature of fast fashion.</p>
                    </div>
                    <div className="about-image">
                        <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop&q=60" alt="Lumé Atelier Studio" />
                    </div>
                </div>

                <div className="values-section section-padding">
                    <h2 className="text-center">Our Core Values</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <h3>Sustainability</h3>
                            <p>We source eco-friendly fabrics and use packaging that leaves a minimal footprint on our planet. Every piece is created with longevity in mind.</p>
                        </div>
                        <div className="value-card">
                            <h3>Craftsmanship</h3>
                            <p>Each garment is meticulously crafted by skilled artisans who take pride in their work. We celebrate the art of traditional tailoring merged with modern silhouettes.</p>
                        </div>
                        <div className="value-card">
                            <h3>Ethical Production</h3>
                            <p>We maintain transparent supply chains and ensure fair wages and safe working conditions for everyone involved in creating our collections.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
