const AUTH_API_URL = (import.meta.env.VITE_AUTH_API_URL || "http://localhost:5004").replace(/\/+$/, "");
const FARMORBIT_API_URL = (
  import.meta.env.VITE_FARMORBIT_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function errorMessage(status) {
  if (status === 400) return "Please review the submitted information and try again.";
  if (status === 401) return "Email or password is incorrect, or your session has expired.";
  if (status === 403) return "Your account does not have permission for this action.";
  if (status === 404) return "The requested FarmOrbit record could not be found.";
  if (status === 409) return "An account already exists with this email address.";
  if (status === 503 || status >= 500) return "The service is temporarily unavailable. Please try again.";
  return "The request could not be completed. Please try again.";
}

async function request(baseUrl, path, { method = "GET", token, body } = {}) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Could not connect to FarmOrbit. Check that the required API server is running.");
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError("FarmOrbit returned an unreadable response.", response.status);
  }

  if (!response.ok) {
    throw new ApiError(errorMessage(response.status), response.status);
  }
  if (!payload || payload.success !== true) {
    throw new ApiError("FarmOrbit could not confirm that the request succeeded.", response.status);
  }

  return payload;
}

export const authApi = {
  register: (body) => request(AUTH_API_URL, "/api/auth/register", { method: "POST", body }),
  login: (body) => request(AUTH_API_URL, "/api/auth/login", { method: "POST", body }),
  profile: (token) => request(AUTH_API_URL, "/api/auth/profile", { token }),
};

export const farmApi = {
  listMachinery: (token) => request(FARMORBIT_API_URL, "/api/machinery", { token }),
  getMachinery: (id, token) => request(FARMORBIT_API_URL, `/api/machinery/${encodeURIComponent(id)}`, { token }),
  createMachinery: (body, token) =>
    request(FARMORBIT_API_URL, "/api/machinery", { method: "POST", token, body }),
  updateMachinery: (id, body, token) =>
    request(FARMORBIT_API_URL, `/api/machinery/${encodeURIComponent(id)}`, {
      method: "PUT",
      token,
      body,
    }),
  deleteMachinery: (id, token) =>
    request(FARMORBIT_API_URL, `/api/machinery/${encodeURIComponent(id)}`, {
      method: "DELETE",
      token,
    }),
  createBooking: (body, token) =>
    request(FARMORBIT_API_URL, "/api/bookings", { method: "POST", token, body }),
};
