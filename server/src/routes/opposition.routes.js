import express from "express";
import {
  getOppositions,
  getOppositionById,
} from "../controllers/opposition.controller.js";

const router = express.Router();

router.get("/", getOppositions);
router.get("/:id", getOppositionById);

export default router;
