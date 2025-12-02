
import { Link } from 'react-router-dom';
import { ArrowRight } from '@carbon/icons-react';
import './NavigationMenu.scss';

interface NavigationMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const NavigationMenu: React.FC<NavigationMenuProps> = ({ isOpen, onClose }) => {
    return (
        <div className={`navigation-menu ${isOpen ? 'open' : ''}`}>
            <div className="navigation-menu-content">
                {/* Left Column: Main Navigation */}
                <div className="nav-column nav-column-left">
                    <div className="section-divider"></div>
                    <h3 className="nav-section-title">NAVIGATION</h3>
                    <ul className="nav-list main-nav">
                        <li><Link to="/product" onClick={onClose}><span className="dagr-text">D.A.G.R.</span></Link></li>
                        <li><Link to="/solutions" onClick={onClose}>Our Solutions</Link></li>
                        <li className="risk-item">
                            <ArrowRight size={20} className="arrow-icon corner-arrow" />
                            <Link to="/solutions/risk" onClick={onClose}><span className="risk-text">RISK</span></Link>
                        </li>
                        <li><Link to="/resources" onClick={onClose}>Resources</Link></li>
                        <li><Link to="/about" onClick={onClose}><span className="brand-elam">ELAM</span> <span className="brand-global">GLOBAL</span></Link></li>
                    </ul>
                </div>

                {/* Middle Column: Resources & Use Cases */}
                <div className="nav-column nav-column-middle">
                    {/* Resources Section */}
                    <div className="content-section">
                        <div className="section-divider"></div>
                        <div className="section-header">
                            <h3 className="nav-section-title">RESOURCES</h3>
                            <Link to="/resources" onClick={onClose} className="section-link">
                                View all Resources <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div className="resources-grid">
                            <p className="coming-soon-text">[COMING SOON]</p>
                        </div>
                    </div>

                    {/* Use Cases Section */}
                    <div className="content-section">
                        <div className="section-divider"></div>
                        <div className="section-header">
                            <h3 className="nav-section-title">USE CASES</h3>
                            <Link to="/solutions" onClick={onClose} className="section-link">
                                View all Use Cases <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div className="use-cases-list">
                            <p className="coming-soon-text">[COMING SOON]</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Solutions & Quick Links */}
                <div className="nav-column nav-column-right">
                    {/* Our Solutions Section */}
                    <div className="content-section">
                        <div className="section-divider"></div>
                        <div className="section-header">
                            <h3 className="nav-section-title">OUR SOLUTIONS</h3>
                            <Link to="/solutions" onClick={onClose} className="section-link">
                                View all Solutions <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div className="solutions-content">
                            <Link to="/solutions/risk" onClick={onClose} className="solution-title-link">
                                <h4 className="solution-title">RISK</h4>
                            </Link>
                            <p className="solution-description">
                                Advanced risk analytics and monitoring capabilities for portfolio management and investment strategies.
                            </p>
                        </div>
                    </div>

                    {/* Quick Links Section */}
                    <div className="content-section">
                        <div className="section-divider"></div>
                        <h3 className="nav-section-title">QUICK LINKS</h3>
                        <ul className="quick-links-list">
                            <li><Link to="/about" onClick={onClose}>About</Link></li>
                            <li><Link to="/investor-relations" onClick={onClose}>Investor Relations</Link></li>
                            <li><Link to="/news" onClick={onClose}>News</Link></li>
                            <li><Link to="/contact" onClick={onClose}>Contact</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NavigationMenu;
