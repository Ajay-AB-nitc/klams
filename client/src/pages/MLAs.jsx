import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GlobalSearch, { HighlightText } from "../components/GlobalSearch";

// Helper function for Levenshtein Distance
const calculateDistance = (a, b) => {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const matrix = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(null));

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const indicator = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i][j - 1] + 1,
        matrix[i - 1][j] + 1,
        matrix[i - 1][j - 1] + indicator
      );
    }
  }
  return matrix[a.length][b.length];
};

export default function MLAs() {
  const [mlas, setMlas] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filteredMlas, setFilteredMlas] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch("http://localhost:5011/mlas")
      .then(res => res.json())
      .then(data => {
        // Filter out fuzzy duplicate MLA names
        const uniqueMlas = [];
        const seenNames = [];

        data.forEach(m => {
          if (!m.name) return;

          const normName = m.name.toLowerCase().replace(/[^a-z0-9]/g, '');

          let isDuplicate = false;
          for (const seen of seenNames) {
            const maxDiff = Math.max(2, Math.floor(normName.length * 0.15));
            if (calculateDistance(normName, seen) <= maxDiff) {
              isDuplicate = true;
              break;
            }
          }

          if (!isDuplicate) {
            seenNames.push(normName);
            uniqueMlas.push(m);
          }
        });

        setMlas(uniqueMlas);
        setFilteredMlas(uniqueMlas);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching MLAs:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading">Loading MLAs...</div>;
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Members of Legislative Assembly</h1>
        <p>Explore the details of the elected representatives.</p>
      </header>

      <GlobalSearch
        data={mlas}
        searchFields={['name', 'constituency', 'party']}
        onSearch={setFilteredMlas}
        setQuery={setSearchQuery}
      />

      {filteredMlas.length === 0 ? (
        <div className="no-search-results">
          <p>No results found for "<strong>{searchQuery}</strong>"</p>
        </div>
      ) : (
        <div className="card-grid">
          {filteredMlas.map((m, index) => (
            <Link
              to={`/mlas/${m.mla_id}`}
              className={`card ${index === 0 ? 'search-result-item' : ''}`}
              key={m.mla_id}
            >
              <div className="card-content">
                <h3><HighlightText text={m.name} highlight={searchQuery} /></h3>
                <span className="badge">View Profile</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
