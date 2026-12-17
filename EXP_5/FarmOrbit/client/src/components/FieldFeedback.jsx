export function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p className="field-error" id={id}>
      {message}
    </p>
  );
}

export function FormFeedback({ kind, message }) {
  if (!message) return null;
  const isError = kind === "error";
  return (
    <p
      aria-live={isError ? "assertive" : "polite"}
      className={`form-feedback form-feedback--${isError ? "error" : "success"}`}
      role={isError ? "alert" : "status"}
    >
      {message}
    </p>
  );
}
