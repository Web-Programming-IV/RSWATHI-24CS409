import Machinery, {
  MACHINERY_CATEGORIES,
} from "../models/Machinery.js";
import createHttpError from "../middleware/createHttpError.js";
import {
  getObjectBody,
  rejectUnsupportedFields,
} from "../utils/requestBody.js";

const editableFields = [
  "machineryName",
  "category",
  "description",
  "rentalPricePerHour",
  "location",
  "availability",
  "ownerName",
  "contactNumber",
  "imageUrl",
];

export async function createMachinery(request, response) {
  const body = getObjectBody(request.body);
  rejectUnsupportedFields(body, editableFields);

  const machinery = await Machinery.create(body);

  response.status(201).json({
    success: true,
    message: "Machinery added successfully.",
    data: machinery,
  });
}

export async function getAllMachinery(_request, response) {
  const machinery = await Machinery.find().sort({ createdAt: -1 });

  response.status(200).json({
    success: true,
    message: "Machinery retrieved successfully.",
    count: machinery.length,
    data: machinery,
  });
}

export async function getMachineryById(request, response) {
  const machinery = await Machinery.findById(request.params.id);

  if (!machinery) {
    throw createHttpError(404, "Machinery record was not found.");
  }

  response.status(200).json({
    success: true,
    message: "Machinery retrieved successfully.",
    data: machinery,
  });
}

export async function updateMachinery(request, response) {
  const body = getObjectBody(request.body);
  rejectUnsupportedFields(body, editableFields);

  if (Object.keys(body).length === 0) {
    throw createHttpError(400, "Provide at least one supported field to update.");
  }

  const machinery = await Machinery.findById(request.params.id);

  if (!machinery) {
    throw createHttpError(404, "Machinery record was not found.");
  }

  Object.assign(machinery, body);
  await machinery.save();

  response.status(200).json({
    success: true,
    message: "Machinery updated successfully.",
    data: machinery,
  });
}

export async function deleteMachinery(request, response) {
  const machinery = await Machinery.findByIdAndDelete(request.params.id);

  if (!machinery) {
    throw createHttpError(404, "Machinery record was not found.");
  }

  response.status(200).json({
    success: true,
    message: "Machinery deleted successfully.",
    data: machinery,
  });
}

export async function getMachineryByCategory(request, response) {
  const requestedCategory = request.params.category.trim().toLowerCase();
  const category = MACHINERY_CATEGORIES.find(
    (item) => item.toLowerCase() === requestedCategory,
  );

  if (!category) {
    throw createHttpError(
      400,
      `Unknown category. Choose one of: ${MACHINERY_CATEGORIES.join(", ")}.`,
    );
  }

  const machinery = await Machinery.find({ category }).sort({ createdAt: -1 });

  response.status(200).json({
    success: true,
    message: `Machinery in category "${category}" retrieved successfully.`,
    count: machinery.length,
    data: machinery,
  });
}

function escapeRegularExpression(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function searchMachinery(request, response) {
  const searchTerm = request.query.name;

  if (typeof searchTerm !== "string" || !searchTerm.trim()) {
    throw createHttpError(400, "Provide a non-empty name query parameter.");
  }

  const namePattern = new RegExp(escapeRegularExpression(searchTerm.trim()), "i");
  const machinery = await Machinery.find({
    machineryName: namePattern,
  }).sort({ createdAt: -1 });

  response.status(200).json({
    success: true,
    message: "Machinery search completed successfully.",
    count: machinery.length,
    data: machinery,
  });
}
