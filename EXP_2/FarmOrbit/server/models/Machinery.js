import mongoose from "mongoose";

export const MACHINERY_CATEGORIES = [
  "Tractor",
  "Harvester",
  "Rotavator",
  "Cultivator",
  "Plough",
  "Seed Drill",
  "Sprayer",
  "Other",
];

export const MACHINERY_AVAILABILITY = ["Available", "Rented", "Maintenance"];

const machinerySchema = new mongoose.Schema(
  {
    machineryName: {
      type: String,
      required: [true, "Machinery name is required."],
      trim: true,
      maxlength: [100, "Machinery name cannot exceed 100 characters."],
    },
    category: {
      type: String,
      required: [true, "Category is required."],
      enum: {
        values: MACHINERY_CATEGORIES,
        message: `Category must be one of: ${MACHINERY_CATEGORIES.join(", ")}.`,
      },
    },
    description: {
      type: String,
      required: [true, "Description is required."],
      trim: true,
      minlength: [10, "Description must be at least 10 characters."],
      maxlength: [2000, "Description cannot exceed 2000 characters."],
    },
    rentalPricePerHour: {
      type: Number,
      required: [true, "Hourly rental price is required."],
      min: [0.01, "Hourly rental price must be greater than zero."],
    },
    location: {
      type: String,
      required: [true, "Location is required."],
      trim: true,
      maxlength: [160, "Location cannot exceed 160 characters."],
    },
    availability: {
      type: String,
      enum: {
        values: MACHINERY_AVAILABILITY,
        message: `Availability must be one of: ${MACHINERY_AVAILABILITY.join(", ")}.`,
      },
      default: "Available",
    },
    ownerName: {
      type: String,
      required: [true, "Owner name is required."],
      trim: true,
      maxlength: [100, "Owner name cannot exceed 100 characters."],
    },
    contactNumber: {
      type: String,
      required: [true, "Contact number is required."],
      trim: true,
      match: [/^[+]?[\d\s().-]{7,20}$/, "Enter a valid contact number."],
    },
    imageUrl: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator(value) {
          if (!value) {
            return true;
          }

          try {
            return ["http:", "https:"].includes(new URL(value).protocol);
          } catch {
            return false;
          }
        },
        message: "Image URL must be a valid HTTP or HTTPS URL.",
      },
    },
  },
  { timestamps: true },
);

const Machinery = mongoose.model("Machinery", machinerySchema);

export default Machinery;
