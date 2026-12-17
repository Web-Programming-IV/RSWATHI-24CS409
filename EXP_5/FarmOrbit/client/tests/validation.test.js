import assert from "node:assert/strict";
import test from "node:test";
import {
  isValidIndianMobile,
  validateBooking,
  validateLogin,
  validateMachinery,
  validateRegistration,
} from "../src/validation/validators.js";

test("registration validates required identity, Indian mobile, password and role", () => {
  const errors = validateRegistration({
    fullName: "Jo",
    email: "not-an-email",
    role: "Admin",
    phoneNumber: "12345",
    location: " ",
    password: "weak",
    confirmPassword: "different",
  });

  assert.equal(errors.fullName, "Enter at least 3 characters.");
  assert.equal(errors.email, "Enter a valid email address.");
  assert.equal(errors.phoneNumber, "Enter a valid 10-digit Indian mobile number.");
  assert.equal(errors.location, "Location is required.");
  assert.equal(errors.role, "Choose Farmer or Machinery Owner.");
  assert.equal(errors.password, "Use at least 8 characters.");
  assert.equal(errors.confirmPassword, "Passwords do not match.");
});

test("registration accepts the EXP_4 user contract for either supported role", () => {
  for (const role of ["Farmer", "Machinery Owner"]) {
    assert.deepEqual(
      validateRegistration({
        fullName: "Ravi Kumar",
        email: "ravi@example.com",
        role,
        phoneNumber: "+91 98765 43210",
        location: "Tenkasi",
        password: "FarmOrbit@123",
        confirmPassword: "FarmOrbit@123",
      }),
      {},
    );
  }
});

test("login rejects blank values and malformed email", () => {
  assert.deepEqual(validateLogin({ email: "  ", password: "  " }), {
    email: "Email address is required.",
    password: "Password is required.",
  });
  assert.equal(validateLogin({ email: "bad", password: "x" }).email, "Enter a valid email address.");
});

test("Indian mobile check supports local and +91 formats", () => {
  assert.equal(isValidIndianMobile("9876543210"), true);
  assert.equal(isValidIndianMobile("+91 98765 43210"), true);
  assert.equal(isValidIndianMobile("1234567890"), false);
});

test("machinery validation follows the EXP_2 schema and availability enum", () => {
  const errors = validateMachinery({
    machineryName: " ",
    category: "Combine",
    description: "short",
    rentalPricePerHour: 0,
    location: "",
    availability: "Unavailable",
    ownerName: "",
    contactNumber: "abc",
    imageUrl: "javascript:alert(1)",
  });

  assert.ok(errors.machineryName);
  assert.ok(errors.category);
  assert.ok(errors.description);
  assert.ok(errors.rentalPricePerHour);
  assert.ok(errors.location);
  assert.ok(errors.availability);
  assert.ok(errors.ownerName);
  assert.ok(errors.contactNumber);
  assert.ok(errors.imageUrl);
});

test("booking rejects missing, past, and zero-duration requests", () => {
  const errors = validateBooking({
    machineryId: "",
    bookingDate: "2000-01-01",
    rentalHours: "0",
  });

  assert.equal(errors.machineryId, "Choose machinery to book.");
  assert.equal(errors.bookingDate, "Booking date cannot be in the past.");
  assert.equal(errors.rentalHours, "Rental duration must be at least one hour.");
});

test("booking accepts the existing single-date and rental-hours API contract", () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setMinutes(tomorrow.getMinutes() - tomorrow.getTimezoneOffset());
  const bookingDate = tomorrow.toISOString().slice(0, 10);

  assert.deepEqual(
    validateBooking({ machineryId: "507f1f77bcf86cd799439011", bookingDate, rentalHours: "4" }),
    {},
  );
});
