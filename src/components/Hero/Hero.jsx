import React from 'react';
import { Grid, Column } from '@carbon/react';
import { ArrowDown } from '@carbon/icons-react';
import './Hero.scss';

const Hero = () => {
    return (
        <div className="hero-section">
            {/* Video Background */}
            <video autoPlay loop muted playsInline className="hero-video">
                <source src="/assets/hero_video.mp4" type="video/mp4" />
            </video>

            {/* Overlay */}
            <div className="hero-overlay"></div>

            <Grid className="hero-grid">
                <Column lg={16} md={8} sm={4}>
                    <div className="hero-content">
                        <h1 className="hero-title">
                            INSTITUTIONAL GRADE <span className="hero-title-highlight">DATA ANALYTICS.</span><br />
                            INSIGHTS POWERED BY <span className="hero-title-highlight">AI.</span>
                        </h1>
                        <p className="hero-subtitle">
                            The all-in-one analytics platform that replaces manual prep, legacy tools, and complexity.
                            <br />
                            Unlock enterprise analytics without writing a single line of code.
                        </p>
                    </div>
                </Column>
            </Grid>

            {/* Scroll to Explore */}
            <div className="hero-scroll-indicator">
                <ArrowDown size={24} />
                <p>Scroll to Explore</p>
            </div>
        </div>
    );
};

export default Hero;
