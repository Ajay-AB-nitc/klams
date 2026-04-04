import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/constituencies">Constituencies</Link> |{" "}
      <Link to="/mlas">MLAs</Link>
    </nav>
  );
}