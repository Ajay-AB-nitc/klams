import express from "express";
import {
  getDistricts,
  getDistrictById,
} from "../controllers/district.controller.js";

const router = express.Router();

router.get("/", getDistricts);
router.get("/:id", getDistrictById);

export default router;
