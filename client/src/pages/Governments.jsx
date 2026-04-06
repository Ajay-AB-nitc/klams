import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Governments() {
  const [governments, setGovernments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cmData, setCmData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5011/governments").then((res) => res.json()),
      fetch("/mla.json").then((res) => res.json())
    ])
      .then(([data, mlaJson]) => {
        setGovernments(data);
        setCmData(mlaJson.kerala_chief_ministers || []);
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
        {governments.map((g) => {
          const cmInfo = cmData.find(cm => {
            const n1 = (cm.name || "").toLowerCase().replace(/[^a-z]/g, "");
            const n2 = (g.chief_minister || "").toLowerCase().replace(/[^a-z]/g, "");
            return n1 && n2 && (n1.includes(n2) || n2.includes(n1));
          });
          return (
            <div className="card" key={g.government_id} style={{ textDecoration: "none", color: "inherit", position: "relative" }}>
              <Link to={`/governments/${g.government_id}`} style={{ display: "block", height: "100%" }}>
                {cmInfo && cmInfo.photo_url && (
                  <div style={{ height: "200px", overflow: "hidden", borderRadius: "1rem 1rem 0 0" }}>
                    <img src={cmInfo.photo_url} alt={g.chief_minister} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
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
              {cmInfo && cmInfo.wikipedia_url && (
                <a href={cmInfo.wikipedia_url} target="_blank" rel="noopener noreferrer" style={{ position: "absolute", top: "10px", right: "10px", backgroundColor: "rgba(0,0,0,0.6)", color: "white", padding: "5px 10px", borderRadius: "20px", fontSize: "0.8rem", textDecoration: "none", zIndex: 10 }}>Wikipedia</a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
