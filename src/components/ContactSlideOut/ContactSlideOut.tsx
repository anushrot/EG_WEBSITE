import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Close } from '@carbon/icons-react';
import './ContactSlideOut.scss';

interface ContactSlideOutProps {
    isOpen: boolean;
    onClose: () => void;
}

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    jobTitle: string;
    company: string;
    country: string;
    message?: string;
}

const ContactSlideOut: React.FC<ContactSlideOutProps> = ({ isOpen, onClose }) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        jobTitle: '',
        company: '',
        country: ''
    });

    // Reset form when closed
    React.useEffect(() => {
        if (!isOpen) {
            const timer = setTimeout(() => {
                setIsSubmitted(false);
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    jobTitle: '',
                    company: '',
                    country: ''
                });
            }, 300); // Wait for transition to finish
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Simulate API call to backend
        // Destination: partner@elamglobal.com
        console.log('Sending form data to partner@elamglobal.com:', formData);

        setTimeout(() => {
            setIsSubmitted(true);
        }, 1000);
    };

    return (
        <>
            {/* Backdrop */}
            {isOpen && <div className="contact-backdrop" onClick={onClose} />}

            {/* Slide-out panel */}
            <div className={`contact-slideout ${isOpen ? 'open' : ''}`}>
                <div className="contact-slideout-header">
                    <div className="header-top-row">
                        <button className="close-button" onClick={onClose} aria-label="Close">
                            <Close size={20} />
                        </button>
                        <p className="contact-slideout-subtitle">CONTACT / DEMO REQUEST + PARTNERSHIP INQUIRY</p>
                        <Link to="/investor-relations" className="investor-relations-link" onClick={onClose}>
                            INVESTOR RELATIONS →
                        </Link>
                    </div>
                    <div className="contact-slideout-title-section">
                        <h2 className="contact-slideout-title">
                            Interested in solving your problems with <span className="brand-elam">ELAM</span> <span className="brand-global">GLOBAL</span>?
                        </h2>
                    </div>
                </div>

                {isSubmitted ? (
                    <div className="success-message-container">
                        <div className="success-content">
                            <h3 className="success-title">Thank you for contacting <br />
                                <span className="brand-elam">ELAM</span> <span className="brand-global">GLOBAL</span>.</h3>
                            <p className="success-text">Our team will get in touch with you soon!</p>
                            <button className="close-success-button" onClick={onClose}>
                                Close
                            </button>
                        </div>
                    </div>
                ) : (
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="firstName">FIRST NAME: *</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="lastName">LAST NAME: *</label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">BUSINESS EMAIL ADDRESS: *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="phone">PHONE NUMBER: *</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="jobTitle">JOB TITLE: *</label>
                            <input
                                type="text"
                                id="jobTitle"
                                name="jobTitle"
                                value={formData.jobTitle}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="company">COMPANY / INSTITUTION: *</label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="country">COUNTRY: *</label>
                            <select
                                id="country"
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select...</option>
                                <option value="US">United States</option>
                                <option value="UK">United Kingdom</option>
                                <option value="CA">Canada</option>
                                <option value="AU">Australia</option>
                                <option value="OTHER">Other</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">TELL US ABOUT YOUR PROJECT, A BIT OF CONTEXT WILL ALLOW US TO CONNECT YOU TO THE RIGHT TEAM FASTER:</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message || ''}
                                onChange={handleChange}
                                rows={5}
                            />
                        </div>

                        <button type="submit" className="submit-button">
                            Submit
                        </button>
                    </form>
                )}
            </div>
        </>
    );
};

export default ContactSlideOut;
