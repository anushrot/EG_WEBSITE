import React from 'react';
import { Link } from 'react-router-dom';
import './Resources.scss';

const Resources = () => {
    return (
        <div className="resources-page">
            <div className="resources-container">
                <h1 className="resources-title">Let's build together!</h1>
                <Link to="/contact" className="contact-button">
                    Contact Us →
                </Link>
            </div>
        </div>
    );
};

export default Resources;
