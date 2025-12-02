import { useState } from 'react';
import Banking from '@carbon/pictograms-react/es/banking';
import PartnerRelationship from '@carbon/pictograms-react/es/partner--relationship';
import Factory from '@carbon/pictograms-react/es/factory';
import Building from '@carbon/pictograms-react/es/building';
import './RiskCityscape.scss';

const RiskCityscape = () => {
    const [activeCase, setActiveCase] = useState<number | null>(null); // No case active by default

    const useCases = [
        {
            id: 0,
            title: "Hedge Fund",
            icon: Banking,
            content: "A global macro hedge fund running multi-asset portfolios could use the RISK Pack to pull prime broker, clearing, and market data feeds into a single holdings-and-prices workflow instead of reconciling several daily files by hand. From that governed pipeline, the team runs daily and intraday VaR and Expected Shortfall with contribution by instrument and factor, so the CIO can see exactly which books and trades are driving tail risk. Historical and hypothetical stress tests are set up as reusable scenarios: rate shocks, equity crashes, FX devaluations, that portfolio managers run before adding or adjusting risk. Limits and alerts on exposures by asset class, country, and curve tenor are enforced in the workflow, so any breach appears immediately on dashboards and triggers review. Investment committee packs are generated directly from the same pipeline, meaning everyone involved in risk discussions is working off identical numbers and assumptions, not debating conflicting spreadsheets."
        },
        {
            id: 1,
            title: "Wealth Management",
            icon: PartnerRelationship,
            content: "A multi-family office advising high-net-worth clients across discretionary portfolios and external mandates could use the RISK Pack to aggregate positions from multiple custodians and managed accounts into a unified view per client, per mandate, and at the firm level. Standard risk snapshots such as volatility, drawdown, VaR, and issuer/sector concentration are produced from a governed workflow, so every client report is calculated the same way and can be drilled down to underlying holdings. Factor and exposure analysis helps advisors show how each client is actually positioned across growth vs value, credit quality, or currency mix relative to their stated risk profile. For key relationships, bespoke 'what if' scenarios (such as rate hikes for bond-heavy portfolios or equity shocks for concentrated positions) are run as part of regular reviews. White-labelled, portal-delivered risk reports come straight from D.A.G.R., backed by full lineage, so compliance can respond confidently to any follow-up questions from clients or regulators."
        },
        {
            id: 2,
            title: "Corporate Treasury",
            icon: Factory,
            content: "A corporate treasury managing cash, short-term investments, and hedging programs for FX and commodities could use the RISK Pack to connect treasury systems, bank balances, investment positions, and hedge books into one coherent view of cash, duration, and hedge effectiveness. Instead of reconciling static reports from banks and internal systems, the team sees a daily, pipeline-driven snapshot of liquidity and counterparty risk by bucket and by bank, with thresholds and alerts when exposures drift outside policy. Stress tests for interest-rate moves, commodity shocks, and FX swings are modelled through the same governed workflows, allowing the treasury to quantify P&L and cash-flow impacts before conditions deteriorate. Those analytics can then be linked into broader liquidity and funding workflows, so board and audit committee reports present a single, consistent story: how investment and hedging risk interact with funding needs, covenants, and upcoming capital projects, with every number traceable back to its source."
        },
        {
            id: 3,
            title: "Investment Bank",
            icon: Building,
            content: "A regional investment bank or dealer with trading and structured-product desks could deploy the RISK Pack to ingest trading book positions, market data, and reference data into governed pipelines that support both regulatory and internal risk views. Desk-level VaR, Expected Shortfall, and sensitivities such as DV01, CS01, and Greeks are calculated consistently across books, with results broken down by product, trader, and factor so risk managers can spot concentrations early. A shared library of historical and regulatory stress scenarios is maintained in D.A.G.R., with parameters and assumptions documented as part of model governance. Any change to curves, models, or key inputs flows through approval workflows, creating a complete audit trail of who changed what and which runs were affected. Validated risk metrics are then pushed via API into existing capital, limit-monitoring, and reporting systems, allowing the firm to keep D.A.G.R. as the governed source of truth without replacing its broader infrastructure."
        }
    ];

    return (
        <div className="risk-cityscape">
            <div className="cityscape-container">
                <h2 className="section-title">Adapts to many financial risk workflows, from daily monitoring to board-level reporting.</h2>

                <div className="cityscape-visual">
                    {/* The Skyline (Clickable Pictograms) */}
                    <div className="skyline">
                        {useCases.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.id}
                                    className={`building-group ${activeCase === index ? 'active' : ''}`}
                                    onClick={() => setActiveCase(index)}
                                >
                                    <Icon className="building-icon" />
                                    <span className="building-label">{item.title}</span>
                                    {activeCase === index && <div className="active-indicator"></div>}
                                </div>
                            );
                        })}

                        {/* Base line */}
                        <div className="ground-line"></div>
                    </div>

                    {/* Detailed Content Box */}
                    <div className="detail-content-wrapper">
                        {useCases.map((item) => (
                            <div
                                key={item.id}
                                className={`detail-box ${activeCase === item.id ? 'visible' : ''}`}
                            >
                                <div className="connector-line"></div>
                                <div className="content-text">
                                    <button
                                        className="close-button"
                                        onClick={() => setActiveCase(null)}
                                        aria-label="Close"
                                    >
                                        ✕
                                    </button>
                                    <h3>{item.title}</h3>
                                    <p>{item.content}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RiskCityscape;
