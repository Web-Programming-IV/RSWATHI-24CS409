import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import "../styles/public-global.css";
import "../styles/Login.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Login() {
  const [role, setRole] = useState("Farmer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!emailPattern.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Enter your password to continue.");
      return;
    }

    setMessage(
      `Demo only: your ${role} login form is valid. Authentication is not connected yet.`,
    );
    navigate(role === "Farmer" ? "/farmer/dashboard" : "/owner/dashboard");
  }

  return (
    <AuthLayout
      description="Sign in to find the tools and people that help your farm grow."
      eyebrow="Welcome back"
      heading="Good to see you."
    >
      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <fieldset className="role-picker">
          <legend>I’m here as a</legend>
          {["Farmer", "Machinery Owner"].map((accountRole) => (
            <button
              aria-pressed={role === accountRole}
              className={`role-picker__option${role === accountRole ? " is-selected" : ""}`}
              key={accountRole}
              onClick={() => setRole(accountRole)}
              type="button"
            >
              <span className="role-picker__dot" />
              {accountRole}
            </button>
          ))}
        </fieldset>
        <div className="field">
          <label htmlFor="login-email">Email address</label>
          <input
            autoComplete="email"
            id="login-email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            type="email"
            value={email}
          />
        </div>
        <div className="field">
          <div className="field__label-row">
            <label htmlFor="login-password">Password</label>
          </div>
          <div className="password-input">
            <input
              autoComplete="current-password"
              id="login-password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              value={password}
            />
            <button
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="password-input__toggle"
              onClick={() => setShowPassword((visible) => !visible)}
              type="button"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>
        <label className="remember-me">
          <input
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            type="checkbox"
          />
          <span>Remember me</span>
        </label>
        {error && (
          <p aria-live="polite" className="form-message form-message--error">
            {error}
          </p>
        )}
        {message && (
          <p aria-live="polite" className="form-message form-message--success">
            {message}
          </p>
        )}
        <button className="button auth-submit" type="submit">
          Log in as {role} <span aria-hidden="true">↗</span>
        </button>
      </form>
      <p className="auth-switch">
        New to FarmOrbit? <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
