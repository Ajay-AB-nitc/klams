import express from "express";
import {
  getMlaTerms,
  getMlaTermById,
} from "../controllers/mlaTerm.controller.js";

const router = express.Router();

router.get("/", getMlaTerms);
router.get("/:id", getMlaTermById);

export default router;
