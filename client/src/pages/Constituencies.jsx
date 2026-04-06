import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Constituencies() {
  const [constituencies, setConstituencies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5011/constituencies")
      .then((res) => res.json())
      .then((data) => {
        setConstituencies(data);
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

      <div className="card-grid">
        {constituencies.map((c) => (
          <Link to={`/constituencies/${c.constituency_id}`} className="card" key={c.constituency_id}>
            <div className="card-content">
              <h3>{c.name}</h3>
              <p style={{ margin: "0.5rem 0", color: "var(--text-secondary)" }}>
                <strong>District:</strong> {c.district}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
  
}
