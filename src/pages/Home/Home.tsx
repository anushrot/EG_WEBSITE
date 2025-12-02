
import Hero from '../../components/Hero/Hero';
import Mission from '../../components/Mission/Mission';
import Experience from '../../components/Experience/Experience';
import CTA from '../../components/CTA/CTA';

interface HomeProps {
    setIsContactOpen: (isOpen: boolean) => void;
}

const Home: React.FC<HomeProps> = ({ setIsContactOpen }) => {
    return (
        <>
            <Hero />
            <Mission />
            <Experience />
            <CTA setIsContactOpen={setIsContactOpen} />
        </>
    );
};

export default Home;
