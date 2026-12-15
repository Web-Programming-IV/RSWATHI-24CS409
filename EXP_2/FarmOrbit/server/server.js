import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectToDatabase, getDatabaseStatus } from "./config/database.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import machineryRoutes from "./routes/machineryRoutes.js";
import errorHandler from "./middleware/errorHandler.js";
import notFound from "./middleware/notFound.js";
import databaseReady from "./middleware/databaseReady.js";

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_request, response) => {
  const databaseStatus = getDatabaseStatus();
  const databaseConnected = databaseStatus === "connected";

  response.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    server: "running",
    database: {
      name: "FarmOrbit",
      status: databaseStatus,
    },
  });
});

app.use("/api/machinery", databaseReady, machineryRoutes);
app.use("/api/bookings", databaseReady, bookingRoutes);
app.use(notFound);
app.use(errorHandler);

const server = app.listen(port, () => {
  console.log(`FarmOrbit Experiment 2 API is listening at http://localhost:${port}`);
  connectToDatabase().catch((error) => {
    console.error(`MongoDB connection failed: ${error.message}`);
  });
});

export { app, server };
