import { getDatabaseStatus } from "../config/database.js";
import mongoose from "../config/database.js";

function databaseReady(_request, response, next) {
  if (mongoose.connection.readyState === 1) {
    next();
    return;
  }

  response.status(503).json({
    success: false,
    message: "MongoDB is not connected. Check server/.env and the Atlas network settings.",
    databaseStatus: getDatabaseStatus(),
  });
}

export default databaseReady;
