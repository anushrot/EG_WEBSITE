import React from 'react';
import { Grid, Column, Tile } from '@carbon/react';
import { ChartLineData, CloudMonitoring, Locked } from '@carbon/react/icons';
import './Features.scss';

const featuresData = [
    {
        icon: <ChartLineData size={32} />,
        title: 'Advanced Analytics',
        description: 'Leverage machine learning and AI to uncover hidden patterns in your data.',
    },
    {
        icon: <CloudMonitoring size={32} />,
        title: 'Cloud Integration',
        description: 'Seamlessly integrate with major cloud providers for scalable data solutions.',
    },
    {
        icon: <Locked size={32} />,
        title: 'Secure & Compliant',
        description: 'Enterprise-grade security ensures your data remains protected and compliant.',
    },
];

const Features = () => {
    return (
        <div className="features-section">
            <Grid>
                <Column lg={16} md={8} sm={4}>
                    <h2 className="features-heading">Why Choose ELAM Global?</h2>
                </Column>
                {featuresData.map((feature, index) => (
                    <Column lg={5} md={4} sm={4} key={index} className="feature-column">
                        <Tile className="feature-tile">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </Tile>
                    </Column>
                ))}
            </Grid>
        </div>
    );
};

export default Features;
