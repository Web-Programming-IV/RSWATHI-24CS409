import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ role, children }) {
  const { token, user, loading, sessionError } = useAuth();
  const location = useLocation();

  if (loading) {
    return <main className="validation-page-message" aria-live="polite">Checking your FarmOrbit session…</main>;
  }

  if (sessionError && !user) {
    return (
      <main className="validation-page-message">
        <h1>Session unavailable</h1>
        <p role="alert">{sessionError}</p>
        <Link className="button" to="/login">Return to login</Link>
      </main>
    );
  }

  if (!token || !user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (user.role !== role) {
    const destination = user.role === "Farmer" ? "/farmer/dashboard" : "/owner/dashboard";
    return <Navigate to={destination} replace />;
  }

  return children;
}
