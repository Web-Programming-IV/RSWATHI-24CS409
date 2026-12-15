import { Router } from "express";
import {
  createBooking,
  deleteBooking,
  getAllBookings,
  getBookingById,
  updateBooking,
} from "../controllers/bookingController.js";
import asyncHandler from "../middleware/asyncHandler.js";
import validateObjectId from "../middleware/validateObjectId.js";

const router = Router();

router
  .route("/")
  .get(asyncHandler(getAllBookings))
  .post(asyncHandler(createBooking));
router
  .route("/:id")
  .get(validateObjectId("id"), asyncHandler(getBookingById))
  .put(validateObjectId("id"), asyncHandler(updateBooking))
  .delete(validateObjectId("id"), asyncHandler(deleteBooking));

export default router;
