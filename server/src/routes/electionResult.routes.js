import express from "express";
import {
  getElectionResults,
  getElectionResultById,
} from "../controllers/electionResult.controller.js";

const router = express.Router();

router.get("/", getElectionResults);
router.get("/:id", getElectionResultById);

export default router;
