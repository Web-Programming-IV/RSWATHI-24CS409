import jwt from "jsonwebtoken";
import User from "../models/User.js";

function safeUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    phoneNumber: user.phoneNumber,
    location: user.location,
  };
}

function generateToken(user) {
  const secret = process.env.JWT_SECRET?.trim();

  if (!secret) {
    throw new Error("JWT_SECRET is missing.");
  }

  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" },
  );
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function register(request, response) {
  try {
    const { fullName, email, password, role, phoneNumber = "", location = "" } = request.body;

    if (!fullName?.trim() || !email?.trim() || !password || !role) {
      return response.status(400).json({
        success: false,
        message: "Full name, email, password and role are required.",
      });
    }

    if (!isValidEmail(email.trim())) {
      return response.status(400).json({ success: false, message: "Enter a valid email address." });
    }

    if (password.length < 8) {
      return response.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    if (!["Farmer", "Machinery Owner"].includes(role)) {
      return response.status(400).json({
        success: false,
        message: "Role must be either Farmer or Machinery Owner.",
      });
    }

    const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
    if (existingUser) {
      return response.status(409).json({
        success: false,
        message: "An account already exists with this email.",
      });
    }

    const user = await User.create({
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      role,
      phoneNumber: String(phoneNumber).trim(),
      location: String(location).trim(),
    });

    return response.status(201).json({
      success: true,
      message: "Registration successful.",
      token: generateToken(user),
      user: safeUser(user),
    });
  } catch (error) {
    if (error?.code === 11000) {
      return response.status(409).json({
        success: false,
        message: "An account already exists with this email.",
      });
    }

    if (error?.name === "ValidationError") {
      return response.status(400).json({
        success: false,
        message: "Invalid registration details.",
      });
    }

    console.error("Registration error:", error.message);
    return response.status(500).json({
      success: false,
      message: "Unable to complete registration.",
    });
  }
}

export async function login(request, response) {
  try {
    const { email, password } = request.body;

    if (!email?.trim() || !password) {
      return response.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    if (!isValidEmail(email.trim())) {
      return response.status(400).json({ success: false, message: "Enter a valid email address." });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
    if (!user) {
      return response.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const passwordMatches = await user.comparePassword(password);
    if (!passwordMatches) {
      return response.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    return response.status(200).json({
      success: true,
      message: "Login successful.",
      token: generateToken(user),
      user: safeUser(user),
    });
  } catch (error) {
    console.error("Login error:", error.message);
    return response.status(500).json({
      success: false,
      message: "Unable to complete login.",
    });
  }
}

export async function getProfile(request, response) {
  try {
    const user = await User.findById(request.user.id);
    if (!user) {
      return response.status(404).json({
        success: false,
        message: "User account was not found.",
      });
    }

    return response.status(200).json({
      success: true,
      user: safeUser(user),
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      message: "Unable to retrieve profile.",
    });
  }
}
