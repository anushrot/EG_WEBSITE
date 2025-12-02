import React, { useState } from 'react';
import { Grid, Column } from '@carbon/react';
import './Mission.scss';

const Mission = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const items = [
        {
            title: 'UNIFIED VISUAL WORKFLOWS',
            description: 'Stop jumping between tools. Design ingestion, cleaning, modeling, and reporting in one visual workflow your whole team can follow.'
        },
        {
            title: 'TRANSPARENT & GOVERNED',
            description: 'Every step is versioned, documented, and auditable—so you always know where a number came from and who approved it.'
        },
        {
            title: 'HUMAN + AI COLLAB',
            description: 'Let AI handle repetitive prep, checks, and monitoring while your analysts focus on questions, scenarios, and decisions.'
        },
        {
            title: 'ADAPTS TO YOUR STACK',
            description: 'Connect to existing data warehouses, BI tools, and sources so you improve how work gets done without rebuilding everything from scratch.'
        }
    ];

    return (
        <div className="mission-section">
            <div className="mission-content-container">
                <p className="mission-intro">
                    We believe that in a world of disconnected systems, inconsistent numbers, and heavy manual workloads, <span className="highlight">AI-assisted, no-code workflows</span> are the key to trustworthy business insights.
                </p>
            </div>

            <div className="mission-items">
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="mission-item"
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                    >
                        <div className="mission-item-content">
                            <div className="description">
                                <p>{item.description}</p>
                            </div>

                            <div className="image-container">
                                {hoveredIndex === index && (
                                    <div className="hover-image">
                                        {/* Empty space reserved for future content */}
                                    </div>
                                )}
                            </div>

                            <div className="title">
                                <h3>{item.title}</h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Mission;
