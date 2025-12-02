
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from '@carbon/icons-react';
import './CTA.scss';

interface CTAProps {
    setIsContactOpen: (isOpen: boolean) => void;
}

const CTA: React.FC<CTAProps> = ({ setIsContactOpen }) => {
    return (
        <div className="cta-section">
            <div className="cta-wrapper">
                <div className="cta-content">
                    <button
                        onClick={() => setIsContactOpen(true)}
                        className="cta-button light"
                    >
                        <span className="cta-text">Request a Demo</span>
                        <ArrowRight size={24} className="cta-icon" />
                    </button>
                    <Link to="/solutions" className="cta-button dark">
                        <span className="cta-text">Explore Solutions</span>
                        <Compass size={24} className="cta-icon" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CTA;
