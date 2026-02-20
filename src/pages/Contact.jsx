import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page container section-padding">
            <div className="contact-header">
                <h1>Get in Touch</h1>
                <p>Have a question or need styling advice? We're here to help.</p>
            </div>

            <div className="contact-layout">
                <div className="contact-info">
                    <div className="info-item">
                        <Mail className="info-icon" />
                        <div>
                            <h3>Email Us</h3>
                            <p>hello@lumeatelier.com</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <Phone className="info-icon" />
                        <div>
                            <h3>Call Us</h3>
                            <p>+91 (800) 123-4567</p>
                            <p className="sub-text">Mon-Fri: 9am - 6pm</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <MapPin className="info-icon" />
                        <div>
                            <h3>Visit Our Studio</h3>
                            <p>124 Elegance Blvd, Suite 400</p>
                            <p>Mumbai, MH 400001</p>
                        </div>
                    </div>

                    <div className="whatsapp-box">
                        <MessageCircle size={28} />
                        <div>
                            <h4>Chat with us on WhatsApp</h4>
                            <p>Get immediate styling assistance.</p>
                        </div>
                        <button className="btn-secondary" style={{ marginLeft: 'auto' }}>Chat Now</button>
                    </div>
                </div>

                <div className="contact-form-container">
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-row">
                            <input type="text" placeholder="First Name" required />
                            <input type="text" placeholder="Last Name" required />
                        </div>
                        <input type="email" placeholder="Email Address" required />
                        <input type="text" placeholder="Subject (Optional)" />
                        <textarea placeholder="Your Message" rows="6" required></textarea>
                        <button type="submit" className="btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
