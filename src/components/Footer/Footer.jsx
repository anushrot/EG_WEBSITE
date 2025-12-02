import React from 'react';
import { Link } from 'react-router-dom';
import { Grid, Column } from '@carbon/react';
import { LogoLinkedin, LogoInstagram } from '@carbon/icons-react';
import './Footer.scss';

const Footer = ({ darkMode = false }) => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={`eg-footer ${darkMode ? 'dark-mode' : ''}`}>
            <div className="footer-wrapper">
                <Grid fullWidth className="footer-grid">
                    {/* Main Content Row */}
                    <Column lg={16} md={8} sm={4} className="footer-content-row">
                        <Grid fullWidth>
                            {/* Col 1: Brand & Socials */}
                            <Column lg={4} md={8} sm={4} className="footer-col brand-col">
                                <div className="brand-content">
                                    <p className="copyright-text">© <span className="brand-elam">ELAM</span> <span className="brand-global">GLOBAL</span> Inc. {currentYear}</p>
                                    <div className="social-buttons">
                                        <a href="https://instagram.com/elam.global" target="_blank" rel="noopener noreferrer" className="social-btn">INSTAGRAM</a>
                                        <a href="https://www.linkedin.com/company/elam-global" target="_blank" rel="noopener noreferrer" className="social-btn">LINKEDIN</a>
                                    </div>
                                </div>
                            </Column>

                            {/* Col 2: Product */}
                            <Column lg={4} md={8} sm={4} className="footer-col">
                                <div className="nav-group">
                                    <h4 className="col-title">PRODUCT</h4>
                                    <ul className="nav-list">
                                        <li><Link to="/product">D.A.G.R.</Link></li>
                                        <li><Link to="/product#product-diagram">Visual Workflow</Link></li>
                                        <li><Link to="/product#product-packs">Packs & Add-ons</Link></li>
                                    </ul>
                                </div>
                            </Column>

                            {/* Col 3: Solutions */}
                            <Column lg={4} md={8} sm={4} className="footer-col">
                                <h4 className="col-title">SOLUTIONS</h4>
                                <ul className="nav-list">
                                    <li><Link to="/solutions/risk">Risk</Link></li>
                                    <li><Link to="/solutions">Operations & Supply Chain</Link></li>
                                    <li><Link to="/solutions">Revenue & Commercial</Link></li>
                                    <li><Link to="/solutions">People & Workforce</Link></li>
                                    <li><Link to="/solutions">ESG & Sustainability</Link></li>
                                    <li><Link to="/solutions">Projects & Transformation</Link></li>
                                </ul>
                            </Column>

                            {/* Col 4: Company */}
                            <Column lg={4} md={8} sm={4} className="footer-col">
                                <h4 className="col-title">COMPANY</h4>
                                <ul className="nav-list">
                                    <li><Link to="/about">About</Link></li>
                                    <li><Link to="/investor-relations">Investor Relations</Link></li>
                                    <li><Link to="/news">News</Link></li>
                                    <li><Link to="/contact">Contact</Link></li>
                                    <li><Link to="/resources">Resources</Link></li>
                                </ul>
                            </Column>
                        </Grid>
                    </Column>
                </Grid>
            </div>
        </footer>
    );
};

export default Footer;
