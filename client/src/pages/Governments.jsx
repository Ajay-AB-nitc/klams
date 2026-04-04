import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Governments() {
  const [governments, setGovernments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5011/governments")
      .then((res) => res.json())
      .then((data) => {
        setGovernments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch governments");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading Governments...</div>;
  if (error) return <div className="error-container"><h2>Error</h2><p>{error}</p></div>;

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Governments</h1>
        <p>Explore all the historical terms and leadership configurations.</p>
      </header>

      <div className="card-grid">
        {governments.map((g) => (
          <Link to={`/governments/${g.government_id}`} className="card" key={g.government_id}>
            <div className="card-content">
              <h3>{g.start_year} - {g.end_year || "Present"}</h3>
              <p style={{ margin: "0.5rem 0", color: "var(--text-secondary)" }}>
                <strong>CM:</strong> {g.chief_minister}
              </p>
              <p style={{ margin: "0", color: "var(--text-secondary)" }}>
                <strong>Coalition:</strong> {g.coalition}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
