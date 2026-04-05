import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DataTable from "../components/DataTable";

export default function ConstituencyDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5011/constituencies/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch constituency details");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="loading">Loading Constituency Details...</div>;
  if (error || !data) return <div className="error-container"><h2>Error</h2><p>{error}</p></div>;

  const { details, mlas } = data;

  return (
    <div className="detail-container" style={{ maxWidth: "1200px" }}>
      <Link to="/constituencies" className="back-link">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Constituencies
      </Link>

      <div className="profile-card" style={{ marginBottom: "3rem" }}>
        <div className="profile-header" style={{ background: "linear-gradient(to bottom right, rgba(99, 102, 241, 0.1), rgba(245, 158, 11, 0.1))" }}>
          <div className="avatar placeholder" style={{ background: "linear-gradient(135deg, var(--primary), #f59e0b)" }}>
            {details.name.charAt(0)}
          </div>
          <h2>{details.name}</h2>
          <span className="badge primary">{details.district} District</span>
        </div>

        <div className="profile-details-grid">
           <div className="detail-item">
            <span className="detail-label">Created Year</span>
            <span className="detail-value">{details.created_year || "Unknown"}</span>
          </div>
          {details.dissolved_year && (
            <div className="detail-item">
              <span className="detail-label">Dissolved Year</span>
              <span className="detail-value">{details.dissolved_year}</span>
            </div>
          )}
          <div className="detail-item">
            <span className="detail-label">Total Terms</span>
            <span className="detail-value">{mlas ? mlas.length : 0}</span>
          </div>
        </div>
      </div>

      <h2 style={{ marginBottom: "1.5rem" }}>Historical Timeline</h2>
      <div className="card full-width">
        {mlas && mlas.length > 0 ? (
          <DataTable data={mlas} />
        ) : (
          <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)" }}>
            No historical records found.
          </div>
        )}
      </div>
    </div>
  );
}
