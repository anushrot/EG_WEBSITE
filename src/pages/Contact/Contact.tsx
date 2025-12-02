
import { Link } from 'react-router-dom';

import './Contact.scss';

interface ContactProps {
    setIsContactOpen: (isOpen: boolean) => void;
}

const Contact: React.FC<ContactProps> = ({ setIsContactOpen }) => {
    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="hero-content">
                    <h1 className="contact-title">Contact Us</h1>
                </div>
            </section>

            {/* Map Section */}
            <section className="contact-map-section">
                <img
                    src="/assets/vancouver.jpeg"
                    alt="Vancouver"
                    className="map-image"
                />
            </section>

            {/* Ways to Reach Us Section */}
            <section className="ways-to-reach-section">
                <div className="ways-container">
                    <h2 className="ways-title">Ways to Reach Us</h2>

                    <div className="ways-grid">
                        {/* Business */}
                        <div className="way-item">
                            <h3>Business</h3>
                            <button
                                className="way-link"
                                onClick={() => setIsContactOpen(true)}
                            >
                                Inquire about becoming a customer
                                <span className="arrow">→</span>
                            </button>
                        </div>

                        {/* Product Training & Support */}
                        <div className="way-item">
                            <h3>Product Training & Support</h3>
                            <button
                                className="way-link"
                                onClick={() => setIsContactOpen(true)}
                            >
                                Get in touch with our Customer Success Services team
                                <span className="arrow">→</span>
                            </button>
                        </div>

                        {/* Media */}
                        <div className="way-item">
                            <h3>Media</h3>
                            <a
                                href="mailto:media@elamglobal.com"
                                className="way-link"
                            >
                                Contact our press and media team
                                <span className="arrow">→</span>
                            </a>
                        </div>

                        {/* Investor Relations */}
                        <div className="way-item">
                            <h3>Investor Relations</h3>
                            <Link
                                to="/investor-relations"
                                className="way-link"
                            >
                                Become a partner in our success
                                <span className="arrow">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Office Locations */}
            <section className="office-locations-section">
                <div className="locations-container">
                    <h2 className="locations-title">Office Locations</h2>

                    <div className="region">
                        <h3 className="region-name">North America</h3>

                        <div className="offices-grid">
                            <div className="office-item">
                                <div className="country-label">CANADA</div>
                                <div className="city-name">Vancouver</div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Contact;
