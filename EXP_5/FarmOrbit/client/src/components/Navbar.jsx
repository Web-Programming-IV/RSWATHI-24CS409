import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";

function Navbar() {
  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="navbar page-container">
        <Brand />
        <div className="navbar__links">
          <Link className="navbar__link navbar__link--active" to="/">
            Home
          </Link>
          <Link className="navbar__link" to="/#about">
            About
          </Link>
          <Link className="navbar__link" to="/#features">
            Features
          </Link>
        </div>
        <div className="navbar__actions">
          <Link className="button button--text" to="/login">
            Log in
          </Link>
          <Link className="button button--small" to="/register">
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
