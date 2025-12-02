import { useState } from 'react';
import {
    DataBlob,
    ChartLineSmooth,
    ChartScatter,
    Warning,
    ModelAlt,
    Debug,
    Dashboard,
    Connect
} from '@carbon/icons-react';
import RiskDashboard from '../../components/RiskDashboard/RiskDashboard';
import RiskCityscape from '../../components/RiskCityscape/RiskCityscape';
import './Risk.scss';

const Risk = () => {
    const [openCapability, setOpenCapability] = useState(null);

    const toggleCapability = (index: number) => {
        setOpenCapability(openCapability === index ? null : index);
    };

    const capabilities = [
        {
            icon: DataBlob,
            title: "Data Coverage & Ingestion",
            description: "Unify all the data needed for risk in a single workflow",
            features: [
                "Multi-source holdings ingestion from custodians and administrators",
                "Benchmark and index constituents integration",
                "Market & reference data including prices, curves, FX, volatility surfaces",
                "Multi-asset instrument coverage (equities, bonds, derivatives)",
                "Visual data pipelines with drag-and-drop workflows",
                "Data validation with exception queues for bad records"
            ]
        },
        {
            icon: ChartLineSmooth,
            title: "Core Risk & Performance Analytics",
            description: "Provide the standard risk toolkit in one governed engine",
            features: [
                "Volatility & distribution metrics (volatility, drawdown, skew, kurtosis)",
                "Value at Risk (VaR) and Expected Shortfall (CVaR)",
                "Ex-ante tracking error & active risk relative to benchmarks",
                "Greeks & sensitivities (duration, convexity, delta, gamma, vega)",
                "Integrated risk/return snapshots and time-series",
                "Attribution hooks for combined risk+performance views"
            ]
        },
        {
            icon: ChartScatter,
            title: "Factor, Exposure & Concentration Analysis",
            description: "See what actually drives your risk",
            features: [
                "Factor model integration (value, size, quality, momentum)",
                "Exposure breakdowns by asset class, sector, country, currency, issuer",
                "Long/short and net exposures with concentration flags",
                "Risk decomposition into factor and idiosyncratic components",
                "Contribution to risk by position, factor, and segment"
            ]
        },
        {
            icon: Warning,
            title: "Stress Testing & Scenario Analysis",
            description: "Understand how portfolios behave when markets move sharply",
            features: [
                "Historical stress tests replaying past crises",
                "User-defined hypothetical scenarios across asset classes",
                "Sensitivity & what-if analysis for single and multi-factor shocks",
                "Liquidity & funding analysis with turnover flags",
                "Cross-asset scenarios (equity, credit, FX combined moves)"
            ]
        },
        {
            icon: ModelAlt,
            title: "Data Quality, Governance & Model Control",
            description: "Make risk outputs explainable and defensible",
            features: [
                "Data quality pipelines with profiling and outlier detection",
                "Exception routing to analysts for review",
                "Central catalogue of risk models and parameters",
                "Version control and approvals for model changes",
                "End-to-end lineage from raw data to final reports",
                "Complete audit trail of who changed what and when"
            ]
        },
        {
            icon: Debug,
            title: "AI-Assisted Risk Workflows",
            description: "Use AI as a co-pilot, not a black box",
            features: [
                "AI-generated workflow suggestions for validation and scenarios",
                "Explainable metrics breaking down VaR, ES, or tracking error",
                "Anomaly detection flagging unusual changes in risk metrics",
                "Natural-language queries over risk outputs",
                "AI-driven insights linking back to workflow canvas"
            ]
        },
        {
            icon: Dashboard,
            title: "Reporting, Dashboards & Client Communication",
            description: "Turn risk analytics into communication your stakeholders can use",
            features: [
                "Standard risk dashboards (VaR/ES, beta, volatility, drawdown)",
                "Investment committee packs with pre-built templates",
                "Regulatory & client reporting with configurable templates",
                "White-label client reports with risk profiles and scenarios",
                "Role-based permissions and secure distribution",
                "Scheduled report generation and distribution"
            ]
        },
        {
            icon: Connect,
            title: "Integration & Extensibility",
            description: "Fit into, not replace, your existing stack",
            features: [
                "REST APIs for pushing risk metrics to downstream systems",
                "CSV/Excel/PDF exports for legacy workflows",
                "Bidirectional links with other D.A.G.R. Packs",
                "Open architecture for custom pricing libraries",
                "Standard interfaces for third-party factor models"
            ]
        }
    ];

    const _whoItsFor = [
        "Boutique and mid-market asset managers",
        "Family offices and multi-family offices",
        "Treasury / investment teams inside corporates",
        "Risk and compliance leads who need explainable, audit-ready metrics"
    ];

    return (
        <div className="risk-page">
            {/* Hero Section */}
            <section className="risk-hero">
                <video autoPlay loop muted playsInline className="risk-hero-video">
                    <source src="/assets/risk_hero.mp4" type="video/mp4" />
                </video>

                <div className="risk-hero-overlay"></div>

                <div className="risk-hero-content">
                    <div className="risk-title-container">
                        <h1 className="risk-title">RISK</h1>
                    </div>

                    <div className="hero-details">
                        <div className="detail-item">
                            <span className="detail-label">
                                VISUAL RISK<br />
                                WORKFLOWS,<br />
                                AUDIT-READY
                            </span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">
                                TIME: 3 MINS<br />
                                SCROLL<br />
                                TO EXPLORE
                            </span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">
                                REAL TIME<br />
                                EXPOSURE AND<br />
                                ATTRIBUTION
                            </span>
                        </div>
                        <div className="detail-item">
                            <span className="detail-label">
                                COPYRIGHT (C) 2025<br />
                                ELAM GLOBAL<br />
                                Inc.
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="risk-intro">
                <div className="intro-container">
                    <div className="intro-text">
                        <h2 className="intro-headline">
                            See risk, performance, and exposures in one governed workflow.
                        </h2>
                        <p className="intro-subhead">
                            The RISK Pack turns fragmented risk spreadsheets and vendor reports into transparent visual pipelines so CIOs, COOs, and risk teams share the same numbers, rationale, and scenarios.
                        </p>
                    </div>

                    <div className="dashboard-preview">
                        <RiskDashboard />
                    </div>
                </div>
            </section>

            {/* Who It's For Section (Cityscape) */}
            <RiskCityscape />

            {/* Capabilities Section */}
            <section className="risk-capabilities">
                <div className="capabilities-container">
                    <h2 className="capabilities-title">Capabilities that make your RISK workflows repeatable and explainable.</h2>

                    <div className="capabilities-grid">
                        {capabilities.map((capability, index) => {
                            const IconComponent = capability.icon;
                            return (
                                <div
                                    key={index}
                                    className={`capability-item ${openCapability === index ? 'open' : ''}`}
                                >
                                    <button
                                        className="capability-header"
                                        onClick={() => toggleCapability(index)}
                                    >
                                        <div className="capability-header-content">
                                            <IconComponent size={32} className="capability-icon" />
                                            <div className="capability-text">
                                                <h3 className="capability-title">{capability.title}</h3>
                                                <p className="capability-description">{capability.description}</p>
                                            </div>
                                        </div>
                                        <span className="capability-toggle">
                                            {openCapability === index ? '−' : '+'}
                                        </span>
                                    </button>
                                    <div className="capability-content">
                                        <ul className="capability-features">
                                            {capability.features.map((feature, fIndex) => (
                                                <li key={fIndex}>{feature}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Risk;
