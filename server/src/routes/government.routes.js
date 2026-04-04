import express from "express";
import {
  getGovernments,
  getGovernmentById,
} from "../controllers/government.controller.js";

const router = express.Router();

router.get("/", getGovernments);
router.get("/:id", getGovernmentById);

export default router;
