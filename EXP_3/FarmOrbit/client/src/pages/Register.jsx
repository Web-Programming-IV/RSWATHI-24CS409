import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import "../styles/public-global.css";
import "../styles/Register.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [accountType, setAccountType] = useState("Farmer");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please complete all required fields.");
      return;
    }

    if (!emailPattern.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("The passwords do not match. Please check and try again.");
      return;
    }

    setSuccess(
      `You're all set, ${fullName.trim()}! This ${accountType} registration is a demo and hasn't been saved.`,
    );
    navigate(accountType === "Farmer" ? "/farmer/dashboard" : "/owner/dashboard");
  }

  return (
    <AuthLayout
      description="Create your account and find your place in a more connected farming community."
      eyebrow="A new season starts here"
      heading="Let’s grow together."
    >
      <form className="auth-form register-form" noValidate onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="register-name">Full name</label>
          <input
            autoComplete="name"
            id="register-name"
            onChange={(event) => setFullName(event.target.value)}
            placeholder="Your full name"
            type="text"
            value={fullName}
          />
        </div>
        <div className="field">
          <label htmlFor="register-email">Email address</label>
          <input
            autoComplete="email"
            id="register-email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            type="email"
            value={email}
          />
        </div>
        <div className="field">
          <label htmlFor="account-type">Account type</label>
          <select
            id="account-type"
            onChange={(event) => setAccountType(event.target.value)}
            value={accountType}
          >
            <option>Farmer</option>
            <option>Machinery Owner</option>
          </select>
        </div>
        <div className="register-form__passwords">
          <div className="field">
            <label htmlFor="register-password">Password</label>
            <input
              autoComplete="new-password"
              id="register-password"
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              type={showPasswords ? "text" : "password"}
              value={password}
            />
          </div>
          <div className="field">
            <label htmlFor="confirm-password">Confirm password</label>
            <input
              autoComplete="new-password"
              id="confirm-password"
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Enter it again"
              type={showPasswords ? "text" : "password"}
              value={confirmPassword}
            />
          </div>
        </div>
        <label className="remember-me show-passwords">
          <input
            checked={showPasswords}
            onChange={(event) => setShowPasswords(event.target.checked)}
            type="checkbox"
          />
          <span>Show passwords</span>
        </label>
        {error && (
          <p aria-live="polite" className="form-message form-message--error">
            {error}
          </p>
        )}
        {success && (
          <p aria-live="polite" className="form-message form-message--success">
            {success}
          </p>
        )}
        <button className="button auth-submit" type="submit">
          Create account <span aria-hidden="true">↗</span>
        </button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
