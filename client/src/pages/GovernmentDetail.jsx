import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DataTable from "../components/DataTable";

export default function GovernmentDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cmData, setCmData] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch(`http://localhost:5011/governments/${id}`).then((res) => {
        if (!res.ok) throw new Error("Failed to fetch government details");
        return res.json();
      }),
      fetch("/mla.json").then((res) => {
        if (!res.ok) return { kerala_chief_ministers: [] };
        return res.json();
      })
    ])
      .then(([json, mlaJson]) => {
        setData(json);
        setCmData(mlaJson.kerala_chief_ministers || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="loading">Loading Government Details...</div>;
  if (error || !data) return <div className="error-container"><h2>Error</h2><p>{error}</p></div>;

  const { details, mlas } = data;
  const cmInfo = cmData.find(cm => {
    const n1 = (cm.name || "").toLowerCase().replace(/[^a-z]/g, "");
    const n2 = (details.chief_minister || "").toLowerCase().replace(/[^a-z]/g, "");
    return n1 && n2 && (n1.includes(n2) || n2.includes(n1));
  });

  return (
    <div className="detail-container" style={{ maxWidth: "1200px" }}>
      <Link to="/governments" className="back-link">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Governments
      </Link>

      <div className="profile-card" style={{ marginBottom: "3rem" }}>
        <div className="profile-header" style={{ position: "relative" }}>
          {cmInfo && cmInfo.photo_url ? (
            <img src={cmInfo.photo_url} alt={details.chief_minister} className="avatar" style={{ width: "6rem", height: "6rem", borderRadius: "50%", objectFit: "cover", marginBottom: "1.5rem", boxShadow: "0 0 0 4px var(--bg-color)" }} />
          ) : (
            <div className="avatar placeholder" style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)" }}>
              {details.start_year.toString().slice(-2)}
            </div>
          )}
          <h2>{details.chief_minister}'s Government</h2>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginTop: "1rem" }}>
            <span className="badge primary">{details.start_year} - {details.end_year || "Present"}</span>
            {cmInfo && cmInfo.wikipedia_url && (
              <a href={cmInfo.wikipedia_url} target="_blank" rel="noopener noreferrer" className="badge" style={{ backgroundColor: "rgba(99, 102, 241, 0.1)", color: "var(--primary)", border: "1px solid rgba(99, 102, 241, 0.2)", textDecoration: "none" }}>Wikipedia</a>
            )}
          </div>
        </div>

        <div className="profile-details-grid">
          <div className="detail-item">
            <span className="detail-label">Chief Minister</span>
            <span className="detail-value">
              <Link to={`/mlas/${details.chief_minister_id}`} style={{ color: "var(--primary)", fontWeight: "600" }}>
                {details.chief_minister}
              </Link>
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Ruling Coalition</span>
            <span className="detail-value">{details.coalition}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Total MLAs</span>
            <span className="detail-value">{mlas.length}</span>
          </div>
        </div>
      </div>

      <h2 style={{ marginBottom: "1.5rem" }}>Ruling MLAs</h2>
      <div className="card full-width">
        <DataTable data={mlas} />
      </div>
    </div>
  );
}
