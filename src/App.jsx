import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import Home from './pages/Home/Home';
import Product from './pages/Product/Product';
import Solutions from './pages/Solutions/Solutions';
import Risk from './pages/Risk/Risk';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import News from './pages/News/News';
import InvestorRelations from './pages/InvestorRelations/InvestorRelations';
import Resources from './pages/Resources/Resources';
import './App.scss';

function AppContent() {
    const [isContactOpen, setIsContactOpen] = useState(false);
    const location = useLocation();
    const isDarkPage = location.pathname === '/solutions' || location.pathname === '/solutions/risk' || location.pathname === '/news' || location.pathname === '/resources';

    return (
        <div className="app-container">
            <Header
                isContactOpen={isContactOpen}
                setIsContactOpen={setIsContactOpen}
            />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home setIsContactOpen={setIsContactOpen} />} />
                    <Route path="/product" element={<Product setIsContactOpen={setIsContactOpen} />} />
                    <Route path="/solutions" element={<Solutions />} />
                    <Route path="/solutions/risk" element={<Risk />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact setIsContactOpen={setIsContactOpen} />} />
                    <Route path="/news" element={<News />} />
                    <Route path="/investor-relations" element={<InvestorRelations />} />
                    <Route path="/resources" element={<Resources />} />
                </Routes>
            </main>
            <Footer darkMode={isDarkPage} />
        </div>
    );
}

function App() {
    return (
        <Router>
            <ScrollToTop />
            <AppContent />
        </Router>
    );
}

export default App;
