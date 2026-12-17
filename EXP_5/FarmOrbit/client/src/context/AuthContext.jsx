import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/api.js";

const TOKEN_KEY = "farmorbit-exp5-token";
const AuthContext = createContext(null);

function readToken() {
  try {
    return {
      token: sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY),
      error: "",
    };
  } catch {
    return { token: null, error: "This browser cannot access session storage. Enable it to sign in." };
  }
}

function isValidUser(user) {
  return Boolean(
    user &&
      typeof user.id === "string" &&
      typeof user.fullName === "string" &&
      typeof user.email === "string" &&
      ["Farmer", "Machinery Owner"].includes(user.role),
  );
}

export function AuthProvider({ children }) {
  const [storedSession] = useState(readToken);
  const [token, setToken] = useState(storedSession.token);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(storedSession.token));
  const [sessionError, setSessionError] = useState(storedSession.error);
  const [notice, setNotice] = useState("");
  const [submittedBookings, setSubmittedBookings] = useState([]);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      setUser(null);
      return undefined;
    }
    if (user) {
      setLoading(false);
      return undefined;
    }

    let active = true;
    setLoading(true);
    authApi
      .profile(token)
      .then((response) => {
        if (!isValidUser(response.user)) throw new Error("Profile response was incomplete.");
        if (active) {
          setUser(response.user);
          setSessionError("");
        }
      })
      .catch((error) => {
        if (!active) return;
        if (error.status === 401) {
          try {
            sessionStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem(TOKEN_KEY);
          } catch {
            setSessionError("Could not clear the expired session from this browser.");
          }
          setToken(null);
          setUser(null);
        } else {
          setSessionError(error.message || "Unable to verify your FarmOrbit session.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, user]);

  const establishSession = useCallback((response, remember = false) => {
    if (!response?.token || !isValidUser(response.user)) {
      throw new Error("FarmOrbit returned an incomplete authentication response.");
    }
    try {
      sessionStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(TOKEN_KEY);
      if (remember) {
        localStorage.setItem(TOKEN_KEY, response.token);
      } else {
        sessionStorage.setItem(TOKEN_KEY, response.token);
      }
    } catch {
      throw new Error("Your account was accepted, but this browser could not save the session.");
    }
    setToken(response.token);
    setUser(response.user);
    setSessionError("");
    setNotice("");
    setLoading(false);
    return response.user;
  }, []);

  const login = useCallback(async (credentials, expectedRole, remember = false) => {
    const response = await authApi.login(credentials);
    if (!response?.token || !isValidUser(response.user)) {
      throw new Error("FarmOrbit returned an incomplete authentication response.");
    }
    if (expectedRole && response.user.role !== expectedRole) {
      throw new Error(`This account is registered as ${response.user.role}. Select that role to continue.`);
    }
    return establishSession(response, remember);
  }, [establishSession]);

  const register = useCallback(async (details) => {
    const response = await authApi.register(details);
    const registeredUser = establishSession(response);
    setNotice(`Account created successfully. Welcome, ${registeredUser.fullName}.`);
    return registeredUser;
  }, [establishSession]);

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(TOKEN_KEY);
      setSessionError("");
    } catch {
      setSessionError("Could not clear the saved session from this browser.");
    }
    setToken(null);
    setUser(null);
    setNotice("");
    setSubmittedBookings([]);
  }, []);

  const recordBooking = useCallback((booking) => {
    setSubmittedBookings((current) => [booking, ...current]);
  }, []);
  const clearNotice = useCallback(() => setNotice(""), []);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      sessionError,
      notice,
      clearNotice,
      login,
      register,
      logout,
      submittedBookings,
      recordBooking,
    }),
    [token, user, loading, sessionError, notice, clearNotice, login, register, logout, submittedBookings, recordBooking],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
