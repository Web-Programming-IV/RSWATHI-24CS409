import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { FieldError, FormFeedback } from "../components/FieldFeedback.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { validateRegistration } from "../validation/validators.js";
import "../styles/public-global.css";
import "../styles/Register.css";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [accountType, setAccountType] = useState("Farmer");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [location, setLocation] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    setSuccess("");
    const values = { fullName, email, role: accountType, phoneNumber, location, password, confirmPassword };
    const nextErrors = validateRegistration(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const registeredUser = await register({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        role: accountType,
        phoneNumber: phoneNumber.trim(),
        location: location.trim(),
      });
      setSuccess(`Account created successfully. Opening your ${registeredUser.role} dashboard…`);
      navigate(
        registeredUser.role === "Farmer" ? "/farmer/dashboard" : "/owner/dashboard",
        { replace: true },
      );
    } catch (error) {
      setFormError(error.message || "Unable to create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function updateField(field, setter, value) {
    setter(value);
    setErrors((current) => ({ ...current, [field]: "" }));
    setFormError("");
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
            aria-describedby={errors.fullName ? "register-name-error" : undefined}
            aria-invalid={Boolean(errors.fullName)}
            className={errors.fullName ? "has-error" : ""}
            id="register-name"
            onChange={(event) => updateField("fullName", setFullName, event.target.value)}
            placeholder="Your full name"
            type="text"
            value={fullName}
          />
          <FieldError id="register-name-error" message={errors.fullName} />
        </div>
        <div className="field">
          <label htmlFor="register-email">Email address</label>
          <input
            autoComplete="email"
            aria-describedby={errors.email ? "register-email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            className={errors.email ? "has-error" : ""}
            id="register-email"
            onChange={(event) => updateField("email", setEmail, event.target.value)}
            placeholder="you@example.com"
            type="email"
            value={email}
          />
          <FieldError id="register-email-error" message={errors.email} />
        </div>
        <div className="field">
          <label htmlFor="account-type">Account type</label>
          <select
            aria-describedby={errors.role ? "register-role-error" : undefined}
            aria-invalid={Boolean(errors.role)}
            className={errors.role ? "has-error" : ""}
            id="account-type"
            onChange={(event) => updateField("role", setAccountType, event.target.value)}
            value={accountType}
          >
            <option>Farmer</option>
            <option>Machinery Owner</option>
          </select>
          <FieldError id="register-role-error" message={errors.role} />
        </div>
        <div className="field">
          <label htmlFor="register-phone">Indian mobile number</label>
          <input
            autoComplete="tel"
            aria-describedby={errors.phoneNumber ? "register-phone-error" : undefined}
            aria-invalid={Boolean(errors.phoneNumber)}
            className={errors.phoneNumber ? "has-error" : ""}
            id="register-phone"
            inputMode="tel"
            onChange={(event) => updateField("phoneNumber", setPhoneNumber, event.target.value)}
            placeholder="9876543210"
            type="tel"
            value={phoneNumber}
          />
          <FieldError id="register-phone-error" message={errors.phoneNumber} />
        </div>
        <div className="field">
          <label htmlFor="register-location">Location</label>
          <input
            autoComplete="address-level2"
            aria-describedby={errors.location ? "register-location-error" : undefined}
            aria-invalid={Boolean(errors.location)}
            className={errors.location ? "has-error" : ""}
            id="register-location"
            onChange={(event) => updateField("location", setLocation, event.target.value)}
            placeholder="City, State"
            type="text"
            value={location}
          />
          <FieldError id="register-location-error" message={errors.location} />
        </div>
        <div className="register-form__passwords">
          <div className="field">
            <label htmlFor="register-password">Password</label>
            <input
              autoComplete="new-password"
              aria-describedby={errors.password ? "register-password-error" : undefined}
              aria-invalid={Boolean(errors.password)}
              className={errors.password ? "has-error" : ""}
              id="register-password"
              onChange={(event) => updateField("password", setPassword, event.target.value)}
              placeholder="At least 8 characters"
              type={showPasswords ? "text" : "password"}
              value={password}
            />
            <FieldError id="register-password-error" message={errors.password} />
          </div>
          <div className="field">
            <label htmlFor="confirm-password">Confirm password</label>
            <input
              autoComplete="new-password"
              aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
              aria-invalid={Boolean(errors.confirmPassword)}
              className={errors.confirmPassword ? "has-error" : ""}
              id="confirm-password"
              onChange={(event) =>
                updateField("confirmPassword", setConfirmPassword, event.target.value)
              }
              placeholder="Enter it again"
              type={showPasswords ? "text" : "password"}
              value={confirmPassword}
            />
            <FieldError id="confirm-password-error" message={errors.confirmPassword} />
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
        <FormFeedback kind="error" message={formError} />
        <FormFeedback kind="success" message={success} />
        <button className="button auth-submit" disabled={submitting} type="submit">
          {submitting ? "Creating account…" : "Create account"}
          {!submitting && <span aria-hidden="true">↗</span>}
        </button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
