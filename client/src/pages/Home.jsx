import React from 'react';
import Geomap from '../components/Geomap';

export default function Home() {
    return (
        <div className="page-container">
            <header className="page-header" style={{ textAlign: "center" }}>
                <h1>Kerala Assembly Elections Tracker</h1>
                <p>Click any constituency on the map below to instantly jump to its historical timeline of winners!</p>
                <h3 style={{ color: "var(--text-secondary)", marginTop: "1rem", fontWeight: "600" }}>
                    Map Coloring: 2021 Election Results
                </h3>
            </header>
            <div style={{ maxWidth: "800px", margin: "0 auto" }}>
                <Geomap />
            </div>
        </div>
    );
}