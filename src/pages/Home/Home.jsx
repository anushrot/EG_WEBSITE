import React from 'react';
import Hero from '../../components/Hero/Hero';
import Mission from '../../components/Mission/Mission';
import Experience from '../../components/Experience/Experience';
import CTA from '../../components/CTA/CTA';

const Home = ({ setIsContactOpen }) => {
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
