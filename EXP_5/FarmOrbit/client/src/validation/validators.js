const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLES = ["Farmer", "Machinery Owner"];
const CATEGORIES = [
  "Tractor",
  "Harvester",
  "Rotavator",
  "Cultivator",
  "Plough",
  "Seed Drill",
  "Sprayer",
  "Other",
];
const AVAILABILITY = ["Available", "Rented", "Maintenance", "Under Maintenance"];

function text(value) {
  return typeof value === "string" ? value : "";
}

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(text(value).trim());
}

export function isValidIndianMobile(value) {
  const phone = text(value).replace(/[\s().-]/g, "");
  const nationalNumber = phone.replace(/^(\+91|91)/, "");
  return /^[6-9]\d{9}$/.test(nationalNumber);
}

export function validateLogin(values) {
  const errors = {};
  const email = text(values.email).trim();
  const password = text(values.password);

  if (!email) errors.email = "Email address is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";

  if (!password.trim()) errors.password = "Password is required.";

  return errors;
}

export function validateRegistration(values) {
  const errors = {};
  const fullName = text(values.fullName).trim();
  const email = text(values.email).trim();
  const password = text(values.password);
  const phoneNumber = text(values.phoneNumber);
  const location = text(values.location).trim();

  if (!fullName) errors.fullName = "Full name is required.";
  else if (fullName.length < 3) errors.fullName = "Enter at least 3 characters.";

  if (!email) errors.email = "Email address is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address.";

  if (!phoneNumber.trim()) errors.phoneNumber = "Mobile number is required.";
  else if (!isValidIndianMobile(phoneNumber)) {
    errors.phoneNumber = "Enter a valid 10-digit Indian mobile number.";
  }

  if (!password) errors.password = "Password is required.";
  else {
    if (password.length < 8) errors.password = "Use at least 8 characters.";
    else if (!/[A-Z]/.test(password)) errors.password = "Add at least one uppercase letter.";
    else if (!/[a-z]/.test(password)) errors.password = "Add at least one lowercase letter.";
    else if (!/\d/.test(password)) errors.password = "Add at least one number.";
    else if (!/[^A-Za-z0-9]/.test(password)) errors.password = "Add at least one special character.";
  }

  if (text(values.confirmPassword) !== password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!location) errors.location = "Location is required.";
  if (!ROLES.includes(values.role)) errors.role = "Choose Farmer or Machinery Owner.";

  return errors;
}

export function validateMachinery(values) {
  const errors = {};
  const machineryName = text(values.machineryName).trim();
  const description = text(values.description).trim();
  const price = Number(values.rentalPricePerHour);
  const location = text(values.location).trim();
  const ownerName = text(values.ownerName).trim();
  const contactNumber = text(values.contactNumber).trim();
  const imageUrl = text(values.imageUrl).trim();

  if (!machineryName) errors.machineryName = "Machinery name is required.";
  if (!CATEGORIES.includes(values.category)) errors.category = "Choose a valid category.";
  if (!description) errors.description = "Description is required.";
  else if (description.length < 10) errors.description = "Enter at least 10 characters.";
  if (!Number.isFinite(price) || price <= 0) {
    errors.rentalPricePerHour = "Enter a price greater than zero.";
  }
  if (!location) errors.location = "Location is required.";
  if (!AVAILABILITY.includes(values.availability)) {
    errors.availability = "Choose a valid availability status.";
  }
  if (!ownerName) errors.ownerName = "Owner name is required.";
  if (!contactNumber || !/^[+]?[\d\s().-]{7,20}$/.test(contactNumber)) {
    errors.contactNumber = "Enter a valid contact number.";
  }
  if (imageUrl) {
    try {
      if (!["http:", "https:"].includes(new URL(imageUrl).protocol)) {
        errors.imageUrl = "Image URL must use HTTP or HTTPS.";
      }
    } catch {
      errors.imageUrl = "Enter a valid image URL.";
    }
  }

  return errors;
}

export function validateBooking(values) {
  const errors = {};
  const bookingDate = text(values.bookingDate);
  const hours = Number(values.rentalHours);

  if (!text(values.machineryId).trim()) errors.machineryId = "Choose machinery to book.";
  if (!bookingDate) errors.bookingDate = "Booking date is required.";
  else {
    const parsedDate = new Date(`${bookingDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(parsedDate.getTime())) errors.bookingDate = "Enter a valid booking date.";
    else if (parsedDate < today) errors.bookingDate = "Booking date cannot be in the past.";
  }
  if (!Number.isFinite(hours) || hours < 1) {
    errors.rentalHours = "Rental duration must be at least one hour.";
  }

  return errors;
}
