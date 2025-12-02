import React from 'react';
import {
    ChartLine,
    Workflows,
    CollaborateWithTeams,
    Cloud,
    LockedNetwork_01,
    Security,
    Rocket,
    User,
    Connect
} from '@carbon/pictograms-react';
import { ArrowDown } from '@carbon/icons-react';
import './About.scss';

const BrandElamGlobal = () => (
    <span className="brand-text">
        <span className="brand-elam">ELAM</span> <span className="brand-global">GLOBAL</span>
    </span>
);

const BrandDAGR = () => (
    <span className="brand-dagr">D.A.G.R.</span>
);

const principles = [
    {
        title: "Closing the gap between data spend and real outcomes",
        subtitle: "Bring governed, AI-assisted analytics within reach of teams that don’t have a giant data department.",
        description: (
            <>
                <BrandElamGlobal /> exists to close the gap between what organisations invest in data and what they actually get back. Too many teams are stuck reconciling dashboards, wrangling spreadsheets, and rebuilding the same analysis in different tools. We’re building <BrandDAGR /> so business, risk, and operations leaders can run their core analytics on a single governed platform without needing to staff a full data engineering and BI organisation.
            </>
        ),
        icon: <ChartLine />
    },
    {
        title: "Turning data, models, and reports into visual workflows",
        subtitle: "Visual workflow infrastructure for analytics, not another point tool.",
        description: (
            <>
                We’re a software company, not a data broker. Like other modern data platforms, our job is to help organisations use the data they already control by turning ingestion, transformations, models, and reports into transparent visual workflows. <BrandDAGR /> provides the connective tissue between your data sources, your analytics, and your operational decisions, so you can move from scattered exports to governed, repeatable pipelines.
            </>
        ),
        icon: <Workflows />
    },
    {
        title: "Analytics that start with people, not algorithms",
        subtitle: "Human-centered, AI-assisted, and governed by design.",
        description: (
            <>
                We believe analytics should start with people and decisions, not algorithms and dashboards. <BrandDAGR /> is built around a few core principles: visual workflows instead of hidden scripts; AI as a co-pilot, not a black box; governance and lineage as defaults, not add-ons; and configuration over custom code wherever possible. The result is a platform that analysts can understand, risk and compliance can trust, and leadership can rely on when decisions really matter.
            </>
        ),
        icon: <CollaborateWithTeams />
    },
    {
        title: "A modern, modular foundation for visual workflows",
        subtitle: "Visual workflows, modular Packs, and a modern cloud-native core.",
        description: (
            <>
                Under the hood, <BrandDAGR /> combines a visual workflow engine, modular domain Packs, and a cloud-native runtime. Workflows orchestrate data across files, APIs, databases, and third-party systems. Packs sit on top as specialised analytic modules starting with the RISK Pack for financial risk, then expanding into operations, revenue, ESG, and more. Everything is designed to be explainable, testable, and production-ready, so teams can move from prototype to daily use without switching tools.
            </>
        ),
        icon: <Cloud />
    },
    {
        title: "Your data stays yours",
        subtitle: "Your data, your controls. We provide the software, not the data business.",
        description: (
            <>
                <BrandElamGlobal /> does not buy, sell, or monetise client data. We provide software that runs in environments under your control; you decide what is connected, who can see it, and what can be done with it. We do not aggregate data across customers, and we don’t train shared models on your proprietary information. Our role is that of a data processor: to give you the governance, lineage, and access controls you need to prove how your numbers were produced and to keep those numbers under your control.
            </>
        ),
        icon: <LockedNetwork_01 />
    },
    {
        title: "Security and governance built into every workflow",
        subtitle: "Built for sensitive workflows, from the first deployment.",
        description: (
            <>
                We assume from day one that our software will be used for sensitive financial, operational, and client data. That means strong identity and access controls, audit trails on every workflow, and clear separation between test and production environments. We align our architecture and operational practices with industry expectations for financial and enterprise software, and we design features so risk, compliance, and audit teams can verify, not just trust, that controls are working.
            </>
        ),
        icon: <Security />
    },
    {
        title: "Working in small, outcome-led pilots",
        subtitle: "Small, focused pilots that ship real workflows, not slide decks.",
        description: (
            <>
                We keep engagements small, concrete, and outcome-led. Most relationships start with a focused paid pilot around one or two real workflows like a recurring risk report, a regulatory pack, or a supply-chain view. Together we connect the data, design the visual workflow, and validate the numbers against your existing process. Once the workflow proves itself, we standardise it, lock in governance, and only then scale it across portfolios, desks, or business units.
            </>
        ),
        icon: <Rocket />
    },
    {
        title: "Experience-led, shaped by real-world complexity",
        subtitle: "Built by operators who’ve sat in the complexity themselves.",
        description: (
            <>
                <BrandElamGlobal /> was founded by team who has worked across aerospace, software, business, infrastructure, and finance. That mix of hands-on operations and advanced analytics shaped how we think about the product: every feature has to be understandable by the people doing the work, defensible to risk and audit, and practical enough to survive in messy, real-world environments. We’re a small, focused team, and we expect our software to be judged on whether it makes real workflows simpler, safer, and faster.
            </>
        ),
        icon: <User />
    },
    {
        title: "From a single Pack to a connected view of your business",
        subtitle: "From one Pack to a connected view of your business.",
        description: (
            <>
                <BrandDAGR /> Core and the RISK Pack are just the beginning. Over time, we’re building a family of Packs that cover risk, revenue, operations, ESG, workforce, and more—each a domain lens over the same governed platform. Our goal is that leaders can finally see how decisions in one part of the organisation affect the rest, without jumping between half a dozen tools and conflicting reports.
            </>
        ),
        icon: <Connect />
    }
];

const About = () => {
    return (
        <div className="about-page">
            <div className="about-container">
                <div className="hero-section">
                    <h1 className="hero-title">
                        <img src="/logos/EG_Logo_A.png" alt="ELAM GLOBAL" className="hero-logo" />
                    </h1>
                    <p className="hero-description">
                        Discover who we are, what we do, and the principles that guide us.
                    </p>
                    <div className="hero-scroll-indicator">
                        <ArrowDown size={24} />
                        <p>Scroll to Explore</p>
                    </div>
                </div>    <hr className="section-divider" />

                <div className="principles-section">
                    {principles.map((principle, index) => (
                        <div key={index} className="principle-item">
                            <div className="principle-row-top">
                                <h2 className="principle-title">{principle.title}</h2>
                                <div className="principle-icon">{principle.icon}</div>
                            </div>
                            <div className="principle-row-bottom">
                                <h3 className="principle-subtitle">{principle.subtitle}</h3>
                                <p className="principle-description">{principle.description}</p>
                            </div>
                            <hr className="item-divider" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
