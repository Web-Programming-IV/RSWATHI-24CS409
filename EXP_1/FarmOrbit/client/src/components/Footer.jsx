import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container site-footer__inner">
        <div>
          <Brand light />
          <p className="site-footer__tagline">
            Good things grow when we share.
          </p>
        </div>
        <div className="site-footer__links">
          <Link to="/">Home</Link>
          <Link to="/#about">About</Link>
          <Link to="/#features">Features</Link>
          <Link to="/login">Log in</Link>
        </div>
        <p className="site-footer__copyright">
          © {new Date().getFullYear()} FarmOrbit · Built for a better harvest.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
