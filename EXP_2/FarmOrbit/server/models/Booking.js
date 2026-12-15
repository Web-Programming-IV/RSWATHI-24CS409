import mongoose from "mongoose";

export const BOOKING_STATUSES = ["Pending", "Approved", "Rejected", "Completed"];

const bookingSchema = new mongoose.Schema(
  {
    machineryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Machinery",
      required: [true, "Machinery ID is required."],
    },
    machineryName: {
      type: String,
      required: [true, "Machinery name is required."],
      trim: true,
    },
    farmerName: {
      type: String,
      required: [true, "Farmer name is required."],
      trim: true,
      maxlength: [100, "Farmer name cannot exceed 100 characters."],
    },
    farmerEmail: {
      type: String,
      required: [true, "Farmer email is required."],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid farmer email address."],
    },
    bookingDate: {
      type: Date,
      required: [true, "Booking date is required."],
    },
    rentalHours: {
      type: Number,
      required: [true, "Rental hours are required."],
      min: [1, "Rental hours must be at least 1."],
    },
    totalCost: {
      type: Number,
      required: [true, "Total cost is required."],
      min: [0.01, "Total cost must be greater than zero."],
    },
    bookingStatus: {
      type: String,
      enum: {
        values: BOOKING_STATUSES,
        message: `Booking status must be one of: ${BOOKING_STATUSES.join(", ")}.`,
      },
      default: "Pending",
    },
  },
  { timestamps: true },
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
