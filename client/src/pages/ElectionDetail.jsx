import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DataTable from "../components/DataTable";

export default function ElectionDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5011/elections/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch election details");
        }
        return res.json();
      })
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="loading">Loading details...</div>;
  }

  if (error || !data) {
    return (
      <div className="error-container">
        <h2>Oops! Something went wrong.</h2>
        <p>{error || "Election not found."}</p>
        <Link to="/elections" className="btn-primary">Back to List</Link>
      </div>
    );
  }

  const { details, results } = data;

  return (
    <div className="detail-container" style={{ maxWidth: "1200px" }}>
      <Link to="/elections" className="back-link">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Elections
      </Link>

      <div className="profile-card" style={{ marginBottom: "3rem" }}>
        <div className="profile-header" style={{ background: "linear-gradient(to bottom right, rgba(99, 102, 241, 0.1), rgba(16, 185, 129, 0.1))" }}>
          <div className="avatar placeholder" style={{ background: "linear-gradient(135deg, var(--primary), #10b981)" }}>
            {details.year.toString().charAt(2)}{details.year.toString().charAt(3)}
          </div>
          <h2>{details.year} Election</h2>
          <span className="badge primary">{details.type}</span>
        </div>

        <div className="profile-details-grid">
          <div className="detail-item">
            <span className="detail-label">Year</span>
            <span className="detail-value">{details.year}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Type</span>
            <span className="detail-value">{details.type}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Contests</span>
            <span className="detail-value">{results ? results.length : 0}</span>
          </div>
        </div>
      </div>

      <h2 style={{ marginBottom: "1.5rem" }}>Constituency Winners</h2>
      <div className="card full-width">
        {results && results.length > 0 ? (
          <DataTable data={results} />
        ) : (
          <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)" }}>
            No election results found for this term.
          </div>
        )}
      </div>
    </div>
  );
}
