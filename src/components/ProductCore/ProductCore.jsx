import React from 'react';
import { ArrowRight } from '@carbon/icons-react';
import './ProductCore.scss';

const ProductCore = () => {
    return (
        <div className="product-core">
            <div className="core-container">
                <div className="core-table">
                    <div className="table-top-row">
                        <span className="brand-elam">ELAM</span>
                        <span className="brand-global">GLOBAL</span>
                        <span className="brand-dagr">D.A.G.R.</span>
                    </div>
                    <div className="table-content-row">
                        <div className="table-left-column">
                            <div className="core-header">
                                <div className="core-title-group">
                                    <span className="core-title">D.A.G.R.</span>
                                </div>
                                <div className="core-subtitle-group">
                                    <span className="core-subtitle">Core</span>
                                    <ArrowRight size={24} className="core-arrow" />
                                </div>
                            </div>
                        </div>
                        <div className="table-right-column">
                            <div className="role-row">
                                <div className="role-category">INGEST</div>
                                <div className="role-name">Architect</div>
                            </div>
                            <div className="role-row">
                                <div className="role-category">DESIGN</div>
                                <div className="role-name">Engineer</div>
                            </div>
                            <div className="role-row">
                                <div className="role-category">ANALYZE</div>
                                <div className="role-name">Analyst</div>
                            </div>
                            <div className="role-row">
                                <div className="role-category">PREDICT</div>
                                <div className="role-name">Scientist</div>
                            </div>
                            <div className="role-row">
                                <div className="role-category">VISUALIZE</div>
                                <div className="role-name">BI Developer</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="core-content">
                    <h2 className="core-content-title">
                        Empower your data and analytics with a team that never sleeps.
                    </h2>
                    <p className="core-content-description">
                        <span className="core-brand-dagr">D.A.G.R.</span> gives you specialised agents that cover each role inside one governed platform. The Architect agent securely syncs data from files, databases, and APIs. The Engineer agent organises, cleans, and prepares datasets with clear explanations and audit logs. The Analyst and Scientist agents generate insights and scenarios from visual, no-code workflows, while the BI Dev agent publishes dashboards and reports your stakeholders can trust. Together, they standardise how data work gets done, so every pipeline is repeatable, explainable, and ready for review.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ProductCore;
