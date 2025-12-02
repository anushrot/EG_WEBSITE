import { useState } from 'react';
import { Close, Search } from '@carbon/icons-react';
import { Link } from 'react-router-dom';
import './SearchOverlay.scss';

import { searchIndex, SearchItem } from '../../data/searchIndex';

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<SearchItem[]>([]);

    const popularSearches = [
        { label: 'D.A.G.R.', link: '/product' },
        { label: 'Risk Analytics', link: '/solutions/risk' },
        { label: 'Visual Workflow', link: '/product#product-diagram' },
        { label: 'Governance', link: '/product' },
        { label: 'Investor Relations', link: '/investor-relations' }
    ];

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.trim() === '') {
            setSearchResults([]);
            return;
        }

        const results = searchIndex.filter(item =>
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.description.toLowerCase().includes(query.toLowerCase())
        );
        setSearchResults(results);
    };

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    };

    return (
        <div className={`search-overlay ${isOpen ? 'open' : ''}`}>
            <div className="search-overlay-content">
                <div className="search-header">
                    <form onSubmit={handleFormSubmit} className="search-form">
                        <Search size={24} className="search-icon-input" />
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={handleSearchChange}
                            autoFocus
                        />
                    </form>
                    <button onClick={onClose} className="close-search-btn">
                        <Close size={32} />
                    </button>
                </div>

                <div className="search-results-container">
                    {searchQuery ? (
                        <div className="search-results">
                            {searchResults.length > 0 ? (
                                <>
                                    <h3 className="results-title">RESULTS ({searchResults.length})</h3>
                                    <div className="results-list">
                                        {searchResults.map((result, index) => (
                                            <Link
                                                key={index}
                                                to={result.link}
                                                className="result-item"
                                                onClick={onClose}
                                            >
                                                <div className="result-category">{result.category}</div>
                                                <h4 className="result-title">{result.title}</h4>
                                                <p className="result-description">{result.description}</p>
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className="no-results">
                                    <p>No results found for "{searchQuery}"</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="popular-searches">
                            <h3 className="popular-searches-title">POPULAR SEARCHES</h3>
                            <div className="popular-searches-list">
                                {popularSearches.map((item, index) => (
                                    <Link
                                        key={index}
                                        to={item.link}
                                        className="popular-search-item"
                                        onClick={onClose}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchOverlay;
