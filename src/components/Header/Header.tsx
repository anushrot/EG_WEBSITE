import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, Close } from '@carbon/icons-react';
import ContactSlideOut from '../ContactSlideOut/ContactSlideOut';
import NavigationMenu from '../NavigationMenu/NavigationMenu';
import SearchOverlay from '../SearchOverlay/SearchOverlay';
import './Header.scss';

interface HeaderProps {
    isContactOpen: boolean;
    setIsContactOpen: (isOpen: boolean) => void;
}

const EGHeader: React.FC<HeaderProps> = ({ isContactOpen, setIsContactOpen }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const location = useLocation();
    const isInvestorPage = location.pathname === '/investor-relations';

    const handleSearchClick = () => {
        if (isMenuOpen) setIsMenuOpen(false); // Close menu if open
        setIsSearchOpen(!isSearchOpen);
    };

    const handleMenuClick = () => {
        if (isSearchOpen) setIsSearchOpen(false); // Close search if open
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <>
            <header className={`eg-header ${isContactOpen ? 'hidden' : ''}`}>
                <div className={`header-container ${(isSearchOpen || isMenuOpen) ? 'dark-mode' : ''}`}>
                    {/* Logo */}
                    <Link to="/" className="header-logo">
                        <img
                            src={(isSearchOpen || isMenuOpen) ? "/assets/EG_Logo_D.png" : "/assets/EG_Logo_B.png"}
                            alt="ELAM GLOBAL"
                            className="logo-image"
                        />
                        {isInvestorPage && <span className="page-identifier">[Investor Relations]</span>}
                    </Link>

                    {/* Actions */}
                    <div className="header-actions">
                        <button
                            className="header-button get-started-button"
                            onClick={() => {
                                setIsSearchOpen(false);
                                setIsMenuOpen(false);
                                setIsContactOpen(true);
                            }}
                        >
                            Get Started
                        </button>

                        <button
                            className="header-icon-button"
                            onClick={handleSearchClick}
                            aria-label={isSearchOpen ? "Close search" : "Search"}
                        >
                            {isSearchOpen ? <Close size={20} /> : <Search size={20} />}
                        </button>

                        <button
                            className="header-icon-button"
                            onClick={handleMenuClick}
                            aria-label={isMenuOpen ? "Close menu" : "Menu"}
                        >
                            {isMenuOpen ? <Close size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Overlays */}
            <ContactSlideOut
                isOpen={isContactOpen}
                onClose={() => setIsContactOpen(false)}
            />
            <NavigationMenu
                isOpen={isMenuOpen}
                onClose={() => setIsMenuOpen(false)}
            />
            <SearchOverlay
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
            />
        </>
    );
};

export default EGHeader;
