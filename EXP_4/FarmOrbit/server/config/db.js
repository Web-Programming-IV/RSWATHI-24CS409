
import mongoose from "mongoose";

// MongoDB connection states
const databaseStates = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

// Display successful connection details
mongoose.connection.on("connected", () => {
  console.log("\n=================================");
  console.log(" FARMORBIT DATABASE CONNECTION");
  console.log("=================================");
  console.log("Status          : Connected");
  console.log("MongoDB Host    :", mongoose.connection.host);
  console.log("Database Name   :", mongoose.connection.name);
  console.log("Users Collection: users");
  console.log("=================================\n");
});

// Handle disconnection
mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB connection was disconnected.");
});

// Handle connection errors
mongoose.connection.on("error", (error) => {
  console.error("MongoDB connection error:", error.message);
});

// Get database connection status
export function getDatabaseStatus() {
  return databaseStates[mongoose.connection.readyState] ?? "unknown";
}

// Connect to MongoDB Atlas
export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new Error(
      "MONGODB_URI is missing. Check your server/.env file."
    );
  }

  try {
    await mongoose.connect(uri, {
      dbName: "FarmOrbit",
      serverSelectionTimeoutMS: 10000,
    });

    console.log("FarmOrbit database connection verified.");

    return mongoose.connection;
  } catch (error) {
    console.error(
      "Failed to connect to MongoDB:",
      error.message
    );

    throw error;
  }
}
