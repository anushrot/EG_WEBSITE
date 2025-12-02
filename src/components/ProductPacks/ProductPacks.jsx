import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Add, Subtract, ArrowRight } from '@carbon/icons-react';
import './ProductPacks.scss';

const ProductPacks = () => {
    const [openPack, setOpenPack] = useState(null);

    const togglePack = (index) => {
        setOpenPack(openPack === index ? null : index);
    };

    const packs = [
        {
            title: "RISK",
            description: "Equip your organisations with the clarity they need to understand risk in real time. The RISK Pack connects portfolios, operations, incidents, and exposure data into one governed view, so leaders can see where they’re over-concentrated, how scenarios play out, and what controls are actually in place. Boards and committees don’t just see outcomes, they see the assumptions, data, and workflows behind them."
        },
        {
            title: "OPERATIONS & SUPPLY CHAIN",
            description: "Link orders, inventory, logistics, and supplier performance into a single picture of how goods move through your business. Leaders can track cycle times, bottlenecks, and disruption risk across plants, lanes, and partners, spotting issues early and testing “what if” scenarios without waiting for manual spreadsheet roll-ups."
        },
        {
            title: "REVENUE & COMMERCIAL",
            description: "Unify CRM, pipeline, billing, and product usage data so go-to-market teams share one view of how value is created. Sales, marketing, and finance see the same reality: segments, conversion, churn, and profitability by client or product, plus the workflows that produce those numbers."
        },
        {
            title: "PEOPLE & WORKFORCE",
            description: "Connect HRIS, time and attendance, capacity planning, and engagement signals. HR and business owners can see attrition risk, skills gaps, and headcount vs. demand in one governed model, instead of chasing conflicting reports from different systems."
        },
        {
            title: "ESG & SUSTAINABILITY",
            description: "Bring together emissions data, energy usage, supplier ESG scores, and incident reporting. Sustainability teams can trace every KPI from carbon intensity to diversity metrics back to its source data and calculations, making it easier to respond to frameworks, regulators, and stakeholder questions with confidence."
        },
        {
            title: "PROJECTS & TRANSFORMATION",
            description: "Align project plans, budgets, resource usage, and outcomes in a single workflow. PMOs and transformation leads can see which initiatives are on track, which are drifting on cost or timeline, and how those shifts roll up into business-level impact, without reconciling half a dozen tools."
        }
    ];

    return (
        <section id="product-packs" className="product-packs-section">
            <div className="packs-container">
                <h2 className="packs-title">
                    <span className="brand-dagr">D.A.G.R.</span> <span className="text-light">core is just the</span> <span className="text-highlight">start</span>
                </h2>

                <div className="packs-content-wrapper">
                    <div className="packs-left">
                        <p className="packs-description">
                            Packs act as domain lenses on the same governed platform, so leaders can pick the areas that matter most, such as risk, revenue, operations, ESG, and more without creating yet another silo. As you add Packs, <span className="brand-dagr">D.A.G.R.</span> connects them into a single model of how your business works, giving you a clear, consistent view of performance and exposure across the whole organisation.
                        </p>
                    </div>

                    <div className="packs-right">
                        <div className="packs-grid">
                            {packs.map((pack, index) => (
                                <div
                                    key={index}
                                    className={`pack-item ${openPack === index ? 'open' : ''}`}
                                >
                                    <button
                                        className="pack-header"
                                        onClick={() => togglePack(index)}
                                    >
                                        <span className="pack-title">{pack.title}</span>
                                        <div className="pack-icon">
                                            {openPack === index ? <Subtract size={20} /> : <Add size={20} />}
                                        </div>
                                    </button>
                                    <div className="pack-content">
                                        <p>{pack.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="packs-cta">
                            <Link to="/solutions" className="explore-button">
                                Explore Solutions <ArrowRight size={20} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductPacks;
