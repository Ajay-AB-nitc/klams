import React, { useState, useEffect } from 'react';
import './GlobalSearch.css';

export default function GlobalSearch({
    data = [],
    searchFields = [],
    onSearch,
    setQuery, // Parent state setter to handle highlights
}) {
    const [localQuery, setLocalQuery] = useState('');

    // Debounce input logic for performance
    useEffect(() => {
        const timer = setTimeout(() => {
            setQuery(localQuery);

            if (localQuery.trim() === '') {
                onSearch(data);
                return;
            }

            // Normalize query by removing non-alphanumeric characters
            const normalizedQuery = localQuery.toLowerCase().replace(/[^a-z0-9]/g, '');

            // Case-insensitive dynamic filtering
            const filtered = data.filter((item) => {
                if (searchFields.length > 0) {
                    // Search only specified fields (e.g., name, constituency)
                    return searchFields.some((field) => {
                        if (!item[field]) return false;
                        const normalizedField = String(item[field]).toLowerCase().replace(/[^a-z0-9]/g, '');
                        return normalizedField.includes(normalizedQuery);
                    });
                } else {
                    // Fallback: search all available string values in the object
                    return Object.values(item).some(val => {
                        if (!val) return false;
                        const normalizedVal = String(val).toLowerCase().replace(/[^a-z0-9]/g, '');
                        return normalizedVal.includes(normalizedQuery);
                    });
                }
            });

            onSearch(filtered);

            // Smooth scroll to the first matched result
            if (filtered.length > 0 && localQuery.trim() !== '') {
                setTimeout(() => {
                    const firstResult = document.querySelector('.search-result-item');
                    if (firstResult) {
                        firstResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 100); // slight delay to allow DOM to render the filtered list
            }
        }, 300); // 300ms debounce

        return () => clearTimeout(timer);
    }, [localQuery, data, searchFields, onSearch, setQuery]);

    return (
        <div className="global-search-container">
            <div className="search-input-wrapper">
                <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="8" strokeWidth="2" />
                    <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                    type="text"
                    className="global-search-input"
                    placeholder="Search MLAs by name, constituency, or party..."
                    value={localQuery}
                    onChange={(e) => setLocalQuery(e.target.value)}
                />
            </div>
        </div>
    );
}

// Reusable Sub-component to Highlight Matched Text
export const HighlightText = ({ text, highlight }) => {
    if (!highlight || !String(highlight).trim()) {
        return <>{text}</>;
    }
    // Normalize highlight by keeping only alphanumerics
    const normalizedHighlight = String(highlight).replace(/[^a-zA-Z0-9]/g, '');
    if (!normalizedHighlight) return <>{text}</>;

    // Build a regex that matches characters separated by any non-alphanumeric characters
    const pattern = normalizedHighlight.split('').join('[^a-zA-Z0-9]*');

    // Case-insensitive Regex to find words
    const regex = new RegExp(`(${pattern})`, 'gi');
    const parts = String(text).split(regex);

    return (
        <>
            {parts.map((part, i) =>
                regex.test(part) ? <mark key={i} className="highlight">{part}</mark> : <span key={i}>{part}</span>
            )}
        </>
    );
};
