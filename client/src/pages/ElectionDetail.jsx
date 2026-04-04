import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ElectionDetail() {
  const { id } = useParams();
  const [election, setElection] = useState(null);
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
      .then(data => {
        setElection(data);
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

  if (error || !election) {
    return (
      <div className="error-container">
        <h2>Oops! Something went wrong.</h2>
        <p>{error || "Election not found."}</p>
        <Link to="/elections" className="btn-primary">Back to List</Link>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <Link to="/elections" className="back-link">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Elections
      </Link>

      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar placeholder">{election.year.toString().charAt(2)}{election.year.toString().charAt(3)}</div>
          <h2>{election.year} Election</h2>
          <span className="badge primary">{election.type}</span>
        </div>

        <div className="profile-details-grid">
          <div className="detail-item">
            <span className="detail-label">Year</span>
            <span className="detail-value">{election.year}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Type</span>
            <span className="detail-value">{election.type}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
