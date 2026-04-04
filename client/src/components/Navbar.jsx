import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">Kerala Assembly DB</Link>
        <div className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/constituencies">Constituencies</Link>
          <Link to="/mlas">MLAs</Link>
        </div>
      </div>
    </nav>
  );
}