import mongoose from "../config/database.js";
import createHttpError from "../middleware/createHttpError.js";
import Booking from "../models/Booking.js";
import Machinery from "../models/Machinery.js";
import {
  getObjectBody,
  rejectUnsupportedFields,
} from "../utils/requestBody.js";

const createFields = [
  "machineryId",
  "farmerName",
  "farmerEmail",
  "bookingDate",
  "rentalHours",
];

const updateFields = [
  "farmerName",
  "farmerEmail",
  "bookingDate",
  "rentalHours",
  "bookingStatus",
];

function getRentalHours(value) {
  const rentalHours = Number(value);

  if (!Number.isFinite(rentalHours) || rentalHours < 1) {
    throw createHttpError(400, "Rental hours must be a number greater than or equal to 1.");
  }

  return rentalHours;
}

function calculateTotalCost(hourlyPrice, rentalHours) {
  return Math.round(hourlyPrice * rentalHours * 100) / 100;
}

export async function createBooking(request, response) {
  const body = getObjectBody(request.body);

  if (Object.hasOwn(body, "totalCost")) {
    throw createHttpError(
      400,
      "Do not send totalCost. The server calculates it from the machinery price and rental hours.",
    );
  }

  rejectUnsupportedFields(body, createFields);

  if (!mongoose.isObjectIdOrHexString(body.machineryId)) {
    throw createHttpError(400, "machineryId must be a valid MongoDB ObjectId.");
  }

  const rentalHours = getRentalHours(body.rentalHours);
  const bookingDate = new Date(body.bookingDate);

  if (!body.bookingDate || Number.isNaN(bookingDate.getTime())) {
    throw createHttpError(400, "Provide a valid bookingDate.");
  }

  const machinery = await Machinery.findById(body.machineryId);

  if (!machinery) {
    throw createHttpError(404, "The requested machinery record was not found.");
  }

  if (machinery.availability !== "Available") {
    throw createHttpError(400, "This machinery is not currently available for booking.");
  }

  const booking = await Booking.create({
    machineryId: machinery._id,
    machineryName: machinery.machineryName,
    farmerName: body.farmerName,
    farmerEmail: body.farmerEmail,
    bookingDate,
    rentalHours,
    totalCost: calculateTotalCost(machinery.rentalPricePerHour, rentalHours),
  });

  response.status(201).json({
    success: true,
    message: "Booking request created successfully.",
    data: booking,
  });
}

export async function getAllBookings(_request, response) {
  const bookings = await Booking.find().sort({ createdAt: -1 });

  response.status(200).json({
    success: true,
    message: "Bookings retrieved successfully.",
    count: bookings.length,
    data: bookings,
  });
}

export async function getBookingById(request, response) {
  const booking = await Booking.findById(request.params.id);

  if (!booking) {
    throw createHttpError(404, "Booking record was not found.");
  }

  response.status(200).json({
    success: true,
    message: "Booking retrieved successfully.",
    data: booking,
  });
}

export async function updateBooking(request, response) {
  const body = getObjectBody(request.body);

  if (Object.hasOwn(body, "totalCost")) {
    throw createHttpError(
      400,
      "Do not send totalCost. The server calculates it from the machinery price and rental hours.",
    );
  }

  rejectUnsupportedFields(body, updateFields);

  if (Object.keys(body).length === 0) {
    throw createHttpError(400, "Provide at least one supported field to update.");
  }

  const booking = await Booking.findById(request.params.id);

  if (!booking) {
    throw createHttpError(404, "Booking record was not found.");
  }

  if (Object.hasOwn(body, "rentalHours")) {
    const rentalHours = getRentalHours(body.rentalHours);
    const machinery = await Machinery.findById(booking.machineryId);

    if (!machinery) {
      throw createHttpError(
        409,
        "The linked machinery record no longer exists, so the booking cost cannot be recalculated.",
      );
    }

    body.rentalHours = rentalHours;
    booking.totalCost = calculateTotalCost(
      machinery.rentalPricePerHour,
      rentalHours,
    );
  }

  Object.assign(booking, body);
  await booking.save();

  response.status(200).json({
    success: true,
    message: "Booking updated successfully.",
    data: booking,
  });
}

export async function deleteBooking(request, response) {
  const booking = await Booking.findByIdAndDelete(request.params.id);

  if (!booking) {
    throw createHttpError(404, "Booking record was not found.");
  }

  response.status(200).json({
    success: true,
    message: "Booking deleted successfully.",
    data: booking,
  });
}
