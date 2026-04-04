import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function MLAs() {
  const [mlas, setMlas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5011/mlas")
      .then(res => res.json())
      .then(data => {
        setMlas(data);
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

      <div className="card-grid">
        {mlas.map(m => (
          <Link to={`/mlas/${m.mla_id}`} className="card" key={m.mla_id}>
            <div className="card-content">
              <h3>{m.name}</h3>
              <span className="badge">View Profile</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
