import express from "express";
import {
  getCoalitions,
  getCoalitionById,
} from "../controllers/coalition.controller.js";

const router = express.Router();

router.get("/", getCoalitions);
router.get("/:id", getCoalitionById);

export default router;
