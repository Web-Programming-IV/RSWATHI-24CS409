import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectToDatabase, getDatabaseStatus } from "./config/db.js";
import { authenticateToken } from "./middleware/authMiddleware.js";
import { getProfile } from "./controllers/authController.js";
import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

const app = express();
const port = Number(process.env.PORT) || 5004;

app.use(cors());
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_request, response) => {
  const status = getDatabaseStatus();
  const connected = status === "connected";

  response.status(connected ? 200 : 503).json({
    success: connected,
    server: "running",
    database: {
      name: "FarmOrbit",
      status,
    },
  });
});

app.use("/api/auth", authRoutes);
app.get("/api/auth/profile", authenticateToken, getProfile);
app.use("/api", dashboardRoutes);

app.use((request, response) => {
  response.status(404).json({
    success: false,
    message: `Route ${request.method} ${request.originalUrl} was not found.`,
  });
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({
      success: false,
      message: "Request body contains invalid JSON.",
    });
  }

  console.error("Unhandled server error:", error);
  return response.status(500).json({
    success: false,
    message: "An internal server error occurred.",
  });
});

const server = app.listen(port, () => {
  console.log(`FarmOrbit Experiment 4 authentication server listening at http://localhost:${port}`);
  connectToDatabase().catch((error) => {
    console.error(`MongoDB connection failed: ${error.message}`);
  });
});

export { app, server };
