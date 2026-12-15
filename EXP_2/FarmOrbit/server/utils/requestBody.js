import createHttpError from "../middleware/createHttpError.js";

export function getObjectBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw createHttpError(400, "The request body must be a JSON object.");
  }

  return body;
}

export function rejectUnsupportedFields(body, allowedFields) {
  const unsupportedFields = Object.keys(body).filter(
    (field) => !allowedFields.includes(field),
  );

  if (unsupportedFields.length > 0) {
    throw createHttpError(
      400,
      `Unsupported field(s): ${unsupportedFields.join(", ")}.`,
    );
  }
}
