import { Router } from "express";
import {
  createMachinery,
  deleteMachinery,
  getAllMachinery,
  getMachineryById,
  getMachineryByCategory,
  searchMachinery,
  updateMachinery,
} from "../controllers/machineryController.js";
import asyncHandler from "../middleware/asyncHandler.js";
import validateObjectId from "../middleware/validateObjectId.js";

const router = Router();

router.get("/search", asyncHandler(searchMachinery));
router.get("/category/:category", asyncHandler(getMachineryByCategory));
router
  .route("/")
  .get(asyncHandler(getAllMachinery))
  .post(asyncHandler(createMachinery));
router
  .route("/:id")
  .get(validateObjectId("id"), asyncHandler(getMachineryById))
  .put(validateObjectId("id"), asyncHandler(updateMachinery))
  .delete(validateObjectId("id"), asyncHandler(deleteMachinery));

export default router;
