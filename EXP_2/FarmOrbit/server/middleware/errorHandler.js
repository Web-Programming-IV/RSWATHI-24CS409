function errorHandler(error, _request, response, next) {
  if (response.headersSent) {
    next(error);
    return;
  }

  let statusCode = error.statusCode ?? error.status ?? 500;
  let message = error.message || "An unexpected server error occurred.";
  let details = error.details;

  if (error.type === "entity.parse.failed") {
    statusCode = 400;
    message = "The request body must contain valid JSON.";
  } else if (error.name === "ValidationError") {
    statusCode = 400;
    message = "One or more fields failed validation.";
    details = Object.values(error.errors).map((fieldError) => ({
      field: fieldError.path,
      message: fieldError.message,
    }));
  } else if (error.name === "CastError") {
    statusCode = 400;
    message = `The value for ${error.path} is invalid.`;
  } else if (error.code === 11000) {
    statusCode = 409;
    message = "A record with the same unique value already exists.";
  }

  if (statusCode >= 500) {
    console.error(error);
    message = "An unexpected server error occurred.";
  }

  const payload = { success: false, message };

  if (details) {
    payload.errors = details;
  }

  response.status(statusCode).json(payload);
}

export default errorHandler;
