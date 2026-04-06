import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-links">
          <Link to="/" className="navbar-brand">
            KLAMS
          </Link>
          <Link to="/">Home</Link>
          <Link to="/mlas">MLAs</Link>
          <Link to="/elections">Elections</Link>
          <Link to="/governments">Governments</Link>
          <Link to="/constituencies">Constituencies</Link>

          <div className="dropdown">
            <button className="dropbtn">Data Tables ▼</button>
            <div className="dropdown-content">
              <Link to="/data/parties">Parties</Link>
              <Link to="/data/districts">Districts</Link>
              <Link to="/data/constituencies">Const Raw</Link>
              <Link to="/data/candidates">Candidates</Link>
              <Link to="/data/electionContests">Election Contests</Link>
              <Link to="/data/electionResults">Election Results</Link>
              <Link to="/data/mlaTerms">MLA Terms</Link>
              <Link to="/data/coalitions">Coalitions</Link>
              <Link to="/data/coalitionParties">Coalition Parties</Link>
              <Link to="/data/governments">Govs Raw</Link>
              <Link to="/data/oppositions">Oppositions</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}