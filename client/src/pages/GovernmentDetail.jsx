import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DataTable from "../components/DataTable";

export default function GovernmentDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5011/governments/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch government details");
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

  if (loading) return <div className="loading">Loading Government Details...</div>;
  if (error || !data) return <div className="error-container"><h2>Error</h2><p>{error}</p></div>;

  const { details, mlas } = data;

  return (
    <div className="detail-container" style={{ maxWidth: "1200px" }}>
      <Link to="/governments" className="back-link">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Governments
      </Link>

      <div className="profile-card" style={{ marginBottom: "3rem" }}>
        <div className="profile-header">
          <div className="avatar placeholder" style={{ background: "linear-gradient(135deg, #10b981, #3b82f6)" }}>
            {details.start_year.toString().slice(-2)}
          </div>
          <h2>{details.chief_minister}'s Government</h2>
          <span className="badge primary">{details.start_year} - {details.end_year || "Present"}</span>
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
