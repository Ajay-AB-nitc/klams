import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./MLADetail.css"; // Import the corresponding CSS that we created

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
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <div style={{ color: "#94a3b8", fontWeight: 500 }}>Loading Representative Profile...</div>
      </div>
    );
  }

  if (error || !mla) {
    return (
      <div className="error-container" style={{ minHeight: "60vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
        <h2 style={{ color: "#ef4444", fontSize: "2rem", marginBottom: "1rem" }}>Oops! Profile Not Found</h2>
        <p style={{ color: "#94a3b8", marginBottom: "2rem", fontSize: "1.1rem" }}>{error || "The requested MLA could not be found."}</p>
        <Link to="/mlas" className="premium-back-btn">Go Back to Directory</Link>
      </div>
    );
  }

  return (
    <div className="premium-wrapper">
      <Link to="/mlas" className="premium-back-btn">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="premium-back-icon">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Directory
      </Link>

      <div className="premium-hero-card">
        <div className="premium-hero-bg"></div>
        
        <div className="premium-hero-content">
          <div className="premium-avatar">
            {mla.name.charAt(0)}
          </div>
          
          <h1 className="premium-title">{mla.name}</h1>
          
          <div className="premium-subtitle">
            {mla.gender === 'M' ? 'Male Representative' : mla.gender === 'F' ? 'Female Representative' : 'Representative'}
          </div>
          
          <div className="premium-badge">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" style={{ width: '16px', height: '16px', marginRight: '6px' }}>
              <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
            </svg>
            Legislative Member Profile
          </div>
        </div>
      </div>

      <div className="premium-section">
        <h3 className="premium-section-title">Legislative Timeline & Terms</h3>
        
        {mla.terms && mla.terms.length > 0 ? (
          <div className="timeline-grid">
            {mla.terms.map((term, index) => (
              <div key={index} className="timeline-card">
                <div className="timeline-header">
                  <div className="timeline-years">
                    {term.start_year} <span>→</span> {term.end_year || "Present"}
                  </div>
                  <div className="timeline-party-badge">
                    {term.party_abbr || term.party}
                  </div>
                </div>
                
                <div className="timeline-details">
                  <div className="detail-group">
                    <span className="detail-label">Political Party</span>
                    <span className="detail-value">{term.party}</span>
                  </div>
                  
                  {term.coalition && (
                    <div className="detail-group">
                      <span className="detail-label">Coalition</span>
                      <span className="detail-value">{term.coalition}</span>
                    </div>
                  )}
                  
                  <div className="detail-group">
                    <span className="detail-label">Constituency</span>
                    <span className="detail-value">{term.constituency}</span>
                  </div>
                  
                  <div className="detail-group">
                    <span className="detail-label">District</span>
                    <span className="detail-value">{term.district}</span>
                  </div>
                  
                  <div className="detail-group">
                    <span className="detail-label">Elected Year</span>
                    <span className="detail-value">{term.election_year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="timeline-card" style={{ textAlign: "center", padding: "3rem" }}>
            <p style={{ color: "#94a3b8", fontSize: "1.1rem" }}>No service terms data available for this member.</p>
          </div>
        )}
      </div>
    </div>
  );
}
