import React, { useState } from 'react';
import {
    ChartMultitype,
    Flow,
    Connect,
    DataBlob,
    ModelBuilder,
    Add,
    Subtract,
    ArrowRight
} from '@carbon/icons-react';
import './ProductDiagram.scss';

const ProductDiagram = () => {
    const [openItem, setOpenItem] = useState(0);

    const toggleItem = (index) => {
        setOpenItem(openItem === index ? -1 : index);
    };

    const features = [
        {
            title: "Governed Visual Pipelines.",
            description: "Design and run analytics as visual pipelines with built-in discipline. Every workflow supports versioning, scheduling, approvals, and full audit trails, so risk, engineering, and business teams can all see the same picture. Branching logic, reusable templates, automated QA checks, side-by-side version diffs, and one-click rollback or replay make it safe to iterate quickly without sacrificing production-grade resilience."
        },
        {
            title: "Unified Data Gateway.",
            description: "Connect the data you already trust instead of rebuilding everything from scratch. D.A.G.R. syncs folders with real-time monitoring, plugs into REST and GraphQL APIs, and offers adapters for both SQL and NoSQL databases. Custodian feeds and market data providers can be onboarded into the same gateway, giving every pipeline a consistent, governable way to pull and push data across your estate."
        },
        {
            title: "Automated Data Quality & Governance.",
            description: "Treat data quality as a first-class pipeline, not an afterthought. Automated checks, exception handling, and profiling run every time a workflow executes, producing transparent quality scorecards your governance teams can rely on. AI-powered “auto-clean” suggestions come with explanations, while exception routing and approval workflows ensure that fixes are reviewed, documented, and fully auditable at each transformation step."
        },
        {
            title: "Explainable AI Workflows.",
            description: "Use AI where it adds leverage, and see exactly how it behaves. D.A.G.R. can generate and extend workflows automatically, but exposes the rationale, parameters, and lineage behind every step so analysts stay in control. Models include explainability overlays, outputs can be wrapped as reusable Packs for rapid expansion across the business, and API/SDK access lets you embed results directly into your existing tools and applications."
        },
        {
            title: "Standardized Reporting & Client Delivery.",
            description: "Move from bespoke decks to consistent, repeatable reporting in minutes. Standardized investment committee packs, regulatory-ready reports, and secure client views are all driven from the same governed workflows. Pre-built dashboard templates cover common use cases, while automated generation and distribution, role-based publishing, and white-label options make it easy to deliver branded, compliant outputs to internal stakeholders and external clients."
        }
    ];

    return (
        <section id="product-diagram" className="product-diagram">
            <div className="section-header">
                <div className="header-title-group">
                    <h2>
                        From ingestion to reporting through transparent, visual automation.
                        <ArrowRight size={36} className="header-arrow" />
                    </h2>
                </div>
                <p className="header-subtitle">
                    Execute faster by letting D.A.G.R. orchestrate the pipelines, while your teams focus on reviewing logic and decisions.
                </p>
            </div>

            <div className="diagram-container">
                <div className="diagram-left">
                    <div className="hub-spoke-graphic">
                        <svg className="connections-svg" viewBox="0 0 500 400">
                            {/* Paths from center to top nodes */}
                            <path d="M250 200 C 250 150, 100 150, 100 80" className="connector-path" />
                            <path d="M250 200 C 250 150, 250 150, 250 80" className="connector-path" />
                            <path d="M250 200 C 250 150, 400 150, 400 80" className="connector-path" />

                            {/* Paths from center to bottom nodes */}
                            <path d="M250 200 C 250 250, 150 250, 150 320" className="connector-path" />
                            <path d="M250 200 C 250 250, 350 250, 350 320" className="connector-path" />
                        </svg>

                        {/* Top Row */}
                        <div className="node-row top">
                            <div className="node-item">
                                <div className="node-icon"><ChartMultitype size={32} /></div>
                                <span className="node-label">Analytics</span>
                            </div>
                            <div className="node-item">
                                <div className="node-icon"><Flow size={32} /></div>
                                <span className="node-label">Workflows</span>
                            </div>
                            <div className="node-item">
                                <div className="node-icon"><Connect size={32} /></div>
                                <span className="node-label">Integrations</span>
                            </div>
                        </div>

                        {/* Center Hub */}
                        <div className="hub-center">
                            <div className="hub-box">
                                <span className="hub-text">D.A.G.R.</span>
                            </div>
                        </div>

                        {/* Bottom Row */}
                        <div className="node-row bottom">
                            <div className="node-item">
                                <div className="node-icon"><DataBlob size={32} /></div>
                                <span className="node-label">Data</span>
                            </div>
                            <div className="node-item">
                                <div className="node-icon"><ModelBuilder size={32} /></div>
                                <span className="node-label">Models</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="diagram-right">
                    <div className="feature-accordion">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className={`accordion-item ${openItem === index ? 'open' : ''}`}
                            >
                                <button
                                    className="accordion-header"
                                    onClick={() => toggleItem(index)}
                                >
                                    <span className="accordion-title">{feature.title}</span>
                                    {openItem === index ? <Subtract size={20} /> : <Add size={20} />}
                                </button>
                                <div className="accordion-content">
                                    <p>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductDiagram;
