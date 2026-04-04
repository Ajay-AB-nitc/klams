import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function MLADetail() {
  const { id } = useParams();
  const [mla, setMla] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5011/mlas/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error("Failed to fetch MLA details");
        }
        return res.json();
      })
      .then(data => {
        setMla(data);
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

  if (error || !mla) {
    return (
      <div className="error-container">
        <h2>Oops! Something went wrong.</h2>
        <p>{error || "MLA not found."}</p>
        <Link to="/mlas" className="btn-primary">Back to List</Link>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <Link to="/mlas" className="back-link">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to MLAs
      </Link>

      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar placeholder">{mla.name.charAt(0)}</div>
          <h2>{mla.name}</h2>
          <span className="badge primary">Active Member</span>
        </div>

        <div className="profile-details-grid">
          <div className="detail-item">
            <span className="detail-label">Date of Birth</span>
            <span className="detail-value">
              {mla.date_of_birth ? new Date(mla.date_of_birth).toLocaleDateString() : "N/A"}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Gender</span>
            <span className="detail-value">{mla.gender || "N/A"}</span>
          </div>
          {/* We can add more info here if joined with other tables later */}
        </div>
      </div>
    </div>
  );
}
