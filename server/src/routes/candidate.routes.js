import express from "express";
import {
  getCandidates,
  getCandidateById,
} from "../controllers/candidate.controller.js";

const router = express.Router();

router.get("/", getCandidates);
router.get("/:id", getCandidateById);

export default router;
