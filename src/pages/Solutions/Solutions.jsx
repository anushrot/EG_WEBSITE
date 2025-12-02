import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@carbon/icons-react';
import './Solutions.scss';

const Solutions = () => {
    const solutions = [
        {
            title: "RISK",
            description: "Govern risk with a single, trusted view of portfolios, exposures, and scenarios.",
            link: "/solutions/risk",
            available: true
        },
        {
            title: "OPERATIONS & SUPPLY CHAIN",
            description: "See how work and goods actually flow across plants, partners, and lanes.",
            available: false
        },
        {
            title: "REVENUE & COMMERCIAL",
            description: "Unify pipeline, billing, and usage into one story of how revenue is created.",
            available: false
        },
        {
            title: "PEOPLE & WORKFORCE",
            description: "Align headcount, skills, and demand with a governed view of your workforce.",
            available: false
        },
        {
            title: "ESG & SUSTAINABILITY",
            description: "Turn ESG and sustainability metrics into explainable, audit-ready workflows.",
            available: false
        },
        {
            title: "PROJECTS & TRANSFORMATION",
            description: "Connect projects, budgets, and outcomes to see which initiatives really move the needle.",
            available: false
        }
    ];

    return (
        <div className="solutions-page">
            <div className="solutions-container">
                <div className="solutions-header">
                    <h1 className="page-title">Solutions</h1>
                    <div className="header-spacer"></div>
                    <p className="page-description">
                        <span className="brand-dagr">D.A.G.R.</span> and its Packs are used across industries to turn fragmented operational, financial, and ESG data into one governed model of the business. Each Pack targets a specific problem space, but they all run on the same core platform so every team works from shared, transparent logic instead of disconnected tools.
                    </p>
                </div>

                <div className="solutions-list">
                    {solutions.map((solution, index) => (
                        <div key={index} className="solution-item">
                            <div className="solution-title-wrapper">
                                <ArrowRight size={24} className="solution-arrow" />
                                <h3 className="solution-title">{solution.title}</h3>
                            </div>
                            <p className="solution-description">{solution.description}</p>
                            <div className="solution-action">
                                {solution.available ? (
                                    <Link to={solution.link} className="learn-more">
                                        Learn More <ArrowRight size={16} />
                                    </Link>
                                ) : (
                                    <span className="coming-soon">Coming Soon</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Solutions;
