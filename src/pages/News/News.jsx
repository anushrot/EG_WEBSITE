import React from 'react';
import { Link } from 'react-router-dom';
import './News.scss';

const News = () => {
    return (
        <div className="news-page">
            <div className="news-container">
                <h1 className="news-title">Stay tuned for more updates</h1>
                <Link to="/contact" className="contact-button">
                    Contact Us →
                </Link>
            </div>
        </div>
    );
};

export default News;
