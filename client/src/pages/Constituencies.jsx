import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GlobalSearch, { HighlightText } from "../components/GlobalSearch";

export default function Constituencies() {
  const [constituencies, setConstituencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filteredConstituencies, setFilteredConstituencies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch("http://localhost:5011/constituencies")
      .then((res) => res.json())
      .then((data) => {
        setConstituencies(data);
        setFilteredConstituencies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch constituencies");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading Constituencies...</div>;
  if (error) return <div className="error-container"><h2>Error</h2><p>{error}</p></div>;

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Constituencies</h1>
        <p>Explore the legislative districts of Kerala.</p>
      </header>

      <GlobalSearch
        data={constituencies}
        searchFields={['name', 'district']}
        onSearch={setFilteredConstituencies}
        setQuery={setSearchQuery}
      />

      {filteredConstituencies.length === 0 ? (
        <div className="no-search-results">
          <p>No results found for "<strong>{searchQuery}</strong>"</p>
        </div>
      ) : (
        <div className="card-grid">
          {filteredConstituencies.map((c, index) => (
            <Link
              to={`/constituencies/${c.constituency_id}`}
              className={`card ${index === 0 ? 'search-result-item' : ''}`}
              key={c.constituency_id}
            >
              <div className="card-content">
                <h3><HighlightText text={c.name} highlight={searchQuery} /></h3>
                <p style={{ margin: "0.5rem 0", color: "var(--text-secondary)" }}>
                  <strong>District:</strong> <HighlightText text={c.district} highlight={searchQuery} />
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
