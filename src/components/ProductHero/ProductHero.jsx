import React from 'react';
import { Grid, Column } from '@carbon/react';
import { ArrowDown } from '@carbon/icons-react';
import './ProductHero.scss';

const ProductHero = () => {
    return (
        <section className="product-hero">
            {/* Video Background */}
            <video autoPlay loop muted playsInline className="product-hero-video">
                <source src="/assets/dagr_hero.mp4" type="video/mp4" />
            </video>

            {/* Overlay */}
            <div className="product-hero-overlay"></div>

            {/* Content */}
            <div className="product-hero-content">
                <div className="dagr-title-container">
                    <h1 className="dagr-title">D.A.G.R.</h1>
                </div>

                <div className="hero-details">
                    <div className="detail-item">
                        <span className="detail-label">
                            EXPLORE<br />
                            OUR DATA<br />
                            ANALYSIS PLATFORM
                        </span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">
                            TIME: 3 MINS<br />
                            SCROLL<br />
                            TO EXPLORE
                        </span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">
                            DISTRIBUTED<br />
                            ASSET GOVERNANCE<br />
                            & RETRIEVAL
                        </span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">COPYRIGHT (C) 2025<br />
                            ELAM GLOBAL<br />
                            Inc.
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductHero;
