import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogoInstagram, TextLongParagraph } from '@carbon/icons-react';
import { SupplyChainOptimization_01, FoundationModel, Path } from '@carbon/pictograms-react';
import './InvestorRelations.scss';

const InvestorRelations = () => {
    const [showContact, setShowContact] = useState(false);

    // Get current date - format as DD MMM YYYY with uppercase month
    const today = new Date();
    const day = today.getDate().toString().padStart(2, '0');
    const month = today.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
    const year = today.getFullYear();
    const formattedDate = `${day} ${month} ${year}`;

    return (
        <div className="investor-relations-page">
            <div className="ir-container">
                {/* Top Box - Data Room */}
                <div className="ir-box ir-box-top">
                    <SupplyChainOptimization_01 className="box-pictogram" />
                    <div className="box-content">
                        <div className="box-date">{formattedDate}</div>
                        <h2 className="box-title">Data Room</h2>
                        <button
                            className="box-link"
                            onClick={() => setShowContact(!showContact)}
                        >
                            MORE →
                        </button>
                        {showContact && (
                            <div className="contact-info">
                                contact us → <a href="mailto:investors@elamglobal.com">investors@elamglobal.com</a>
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="ir-bottom-row">
                    {/* Instagram Box */}
                    <a
                        href="https://instagram.com/elam.global"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ir-box ir-box-instagram"
                    >
                        <FoundationModel className="box-pictogram" />
                        <div className="box-content">
                            <h2 className="box-title">Instagram</h2>
                            <div className="box-footer">
                                <LogoInstagram size={24} className="box-icon" />
                                <span className="box-link">FOLLOW US →</span>
                            </div>
                        </div>
                    </a>

                    {/* Newsroom Box */}
                    <Link to="/news" className="ir-box ir-box-newsroom">
                        <Path className="box-pictogram" />
                        <div className="box-content">
                            <h2 className="box-title">Newsroom</h2>
                            <div className="box-footer">
                                <TextLongParagraph size={24} className="box-icon" />
                                <span className="box-link">READ MORE →</span>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default InvestorRelations;
