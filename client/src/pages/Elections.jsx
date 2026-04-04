import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Elections() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5011/elections")
      .then(res => res.json())
      .then(data => {
        setElections(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching elections:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading">Loading Elections...</div>;
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Elections</h1>
        <p>Explore the history of Legislative Assembly Elections.</p>
      </header>

      <div className="card-grid">
        {elections.map(e => (
          <Link to={`/elections/${e.election_id}`} className="card" key={e.election_id}>
            <div className="card-content">
              <h3>{e.year} - {e.type}</h3>
              <span className="badge">View Details</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
