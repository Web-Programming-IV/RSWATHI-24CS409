import mongoose from "mongoose";

const databaseStates = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting",
};

mongoose.connection.on("connected", () => {
  console.log("Connected to the FarmOrbit MongoDB database.");
});

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB connection was disconnected.");
});

mongoose.connection.on("error", (error) => {
  console.error("MongoDB connection error:", error.message);
});

export function getDatabaseStatus() {
  return databaseStates[mongoose.connection.readyState] ?? "unknown";
}

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new Error(
      "MONGODB_URI is missing. Add your MongoDB Atlas connection string to server/.env and restart the server.",
    );
  }

  await mongoose.connect(uri, {
    dbName: "FarmOrbit",
    serverSelectionTimeoutMS: 5000,
  });
}

export default mongoose;
