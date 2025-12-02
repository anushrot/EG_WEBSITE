import ProductHero from '../../components/ProductHero/ProductHero';
import ProductIntro from '../../components/ProductIntro/ProductIntro';
import ProductCore from '../../components/ProductCore/ProductCore';
import ProductDiagram from '../../components/ProductDiagram/ProductDiagram';
import ProductPacks from '../../components/ProductPacks/ProductPacks';
import './Product.scss';
// Will add more sections later as we build them

interface ProductProps {
    setIsContactOpen: (isOpen: boolean) => void;
}

const Product: React.FC<ProductProps> = ({ setIsContactOpen }) => {
    return (
        <div className="product-page">
            <ProductHero />
            <ProductIntro setIsContactOpen={setIsContactOpen} />
            <ProductCore />
            <ProductDiagram />
            <ProductPacks />
        </div>
    );
};

export default Product;
