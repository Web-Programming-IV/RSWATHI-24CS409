import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { FieldError, FormFeedback } from "../components/FieldFeedback.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { validateLogin } from "../validation/validators.js";
import "../styles/public-global.css";
import "../styles/Login.css";

function Login() {
  const [role, setRole] = useState("Farmer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    const nextErrors = validateLogin({ email, password });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const authenticatedUser = await login(
        { email: email.trim(), password },
        role,
        rememberMe,
      );
      const destination =
        authenticatedUser.role === "Farmer" ? "/farmer/dashboard" : "/owner/dashboard";
      navigate(destination, { replace: true });
    } catch (error) {
      setFormError(error.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
            aria-describedby={errors.email ? "login-email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            className={errors.email ? "has-error" : ""}
            id="login-email"
            onChange={(event) => {
              setEmail(event.target.value);
              setErrors((current) => ({ ...current, email: "" }));
              setFormError("");
            }}
            placeholder="you@example.com"
            type="email"
            value={email}
          />
          <FieldError id="login-email-error" message={errors.email} />
        </div>
        <div className="field">
          <div className="field__label-row">
            <label htmlFor="login-password">Password</label>
          </div>
          <div className="password-input">
            <input
              autoComplete="current-password"
              aria-describedby={errors.password ? "login-password-error" : undefined}
              aria-invalid={Boolean(errors.password)}
              className={errors.password ? "has-error" : ""}
              id="login-password"
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((current) => ({ ...current, password: "" }));
                setFormError("");
              }}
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
          <FieldError id="login-password-error" message={errors.password} />
        </div>
        <label className="remember-me">
          <input
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            type="checkbox"
          />
          <span>Remember me</span>
        </label>
        <FormFeedback kind="error" message={formError} />
        <button className="button auth-submit" disabled={submitting} type="submit">
          {submitting ? "Signing in…" : `Log in as ${role}`}{" "}
          {!submitting && <span aria-hidden="true">↗</span>}
        </button>
      </form>
      <p className="auth-switch">
        New to FarmOrbit? <Link to="/register">Create an account</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
