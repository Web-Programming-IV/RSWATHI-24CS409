import express from "express";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/farmer/dashboard",
  authenticateToken,
  authorizeRoles("Farmer"),
  (request, response) => {
    response.status(200).json({
      success: true,
      message: "Farmer dashboard access granted.",
      role: "Farmer",
      userId: request.user.id,
    });
  },
);

router.get(
  "/owner/dashboard",
  authenticateToken,
  authorizeRoles("Machinery Owner"),
  (request, response) => {
    response.status(200).json({
      success: true,
      message: "Machinery Owner dashboard access granted.",
      role: "Machinery Owner",
      userId: request.user.id,
    });
  },
);

export default router;
