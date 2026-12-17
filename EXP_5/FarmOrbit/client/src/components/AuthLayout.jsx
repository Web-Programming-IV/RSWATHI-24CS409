import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";

function AuthLayout({ children, eyebrow, heading, description }) {
  return (
    <main className="auth-page">
      <section aria-label="FarmOrbit account" className="auth-panel">
        <div className="auth-panel__top">
          <Brand />
          <Link className="auth-back-link" to="/">
            <span aria-hidden="true">←</span> Back to home
          </Link>
        </div>
        <div className="auth-panel__content">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{heading}</h1>
          <p className="auth-panel__description">{description}</p>
          {children}
          <p className="auth-panel__note">
            Your account is managed securely by the FarmOrbit authentication service.
          </p>
        </div>
      </section>
      <aside className="auth-visual" aria-label="Green fields at sunrise">
        <div className="auth-visual__image" />
        <div className="auth-visual__content">
          <span className="auth-visual__label">Rooted in community</span>
          <p>Every field grows stronger when we grow together.</p>
          <span className="auth-visual__credit">Made for the people who grow.</span>
        </div>
      </aside>
    </main>
  );
}

export default AuthLayout;
