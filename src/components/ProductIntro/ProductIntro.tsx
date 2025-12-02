
import { ArrowDown } from '@carbon/icons-react';
import './ProductIntro.scss';

interface ProductIntroProps {
    setIsContactOpen: (isOpen: boolean) => void;
}

const ProductIntro: React.FC<ProductIntroProps> = ({ setIsContactOpen }) => {
    return (
        <div className="product-intro">
            <div className="intro-header">
                <div className="header-left">SOFTWARE</div>
                <div className="header-center">{'D.A.G.R.'}</div>
                <div className="header-right">
                    <button
                        className="get-started-link"
                        onClick={() => setIsContactOpen(true)}
                    >
                        GET STARTED
                    </button>
                </div>
            </div>

            <div className="intro-main">
                <h2 className="main-title">Go beyond dashboards.</h2>
                <h2 className="main-subtitle">Enterprise Analytics</h2>
            </div>

            <div className="intro-footer">
                <p className="footer-text">
                    Turn scattered data and model<br />
                    into reusable, auditable workflows
                </p>
                <div className="scroll-indicator">
                    <ArrowDown size={24} />
                    <span className="scroll-text">Scroll to Explore</span>
                </div>
            </div>
        </div>
    );
};

export default ProductIntro;
