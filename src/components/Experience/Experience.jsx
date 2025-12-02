import React from 'react';
import { Grid, Column } from '@carbon/react';
import { Rocket, ChartLine, User, Cube, Laptop, Security } from '@carbon/icons-react';
import './Experience.scss';

const Experience = () => {
    const items = [
        {
            icon: <ChartLine size={32} />,
            title: 'Outcome-Led Partnership',
            description: 'We start from the business decision you\'re trying to improve, not from features. Each engagement begins with a focused workflow or report that we commit to making faster, clearer, and easier to trust.'
        },
        {
            icon: <Rocket size={32} />,
            title: 'Guided Pilots, Not Theory',
            description: (
                <>
                    Our paid pilots are hands-on. Together we design one or two real workflows in <span className="dagr-text">D.A.G.R.</span>, validate numbers with your team, and document exactly how they're built so you can own them going forward.
                </>
            )
        },
        {
            icon: <Security size={32} />,
            title: 'Governance as a First-Class Citizen',
            description: 'We bring a governance mindset to every workflow: access, approvals, lineage, and audit trail. The result is analysis you can show to clients, regulators, and internal committees without hand-waving.'
        },
        {
            icon: <Laptop size={32} />,
            title: 'Digital-First, Modern Delivery',
            description: 'No endless slide decks or 90s-style rollouts. You get a clear pilot plan, quick security review, and a visual workflow you can click through — supported by responsive, online-first communication.'
        },
        {
            icon: <Cube size={32} />,
            title: 'Modular Packs and Add-Ons',
            description: (
                <>
                    You don't need to solve everything on day one. Start with <span className="dagr-text">D.A.G.R.</span> Core, then add Packs and AI-driven checks where they clearly pay off. Avoid bloated projects; scale capabilities as your needs grow.
                </>
            )
        },
        {
            icon: <User size={32} />,
            title: 'Dedicated Partner Lead',
            description: (
                <>
                    You get a consistent point of contact who understands your stack, your constraints, and your roadmap. From onboarding to expansion, there's always someone accountable on the <span className="brand-elam-text">ELAM</span> <span className="brand-global-text">GLOBAL</span> side.
                </>
            )
        },
    ];

    // Duplicate items to create seamless infinite scroll
    const scrollingItems = [...items, ...items, ...items];

    return (
        <div className="experience-section">
            <div className="experience-header">
                <h2 className="experience-title">
                    Why our partners choose us
                </h2>
            </div>

            <div className="experience-carousel-container">
                <div className="experience-carousel-track">
                    {scrollingItems.map((item, index) => (
                        <div key={index} className="experience-card">
                            <div className="card-header">
                                <h3 className="card-title">{item.title}</h3>
                                <div className="card-icon">{item.icon}</div>
                            </div>
                            <div className="card-body">
                                <p className="card-description">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Experience;
