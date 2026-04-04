import express from "express";
import {
  getElections,
  getElectionById,
} from "../controllers/election.controller.js";

const router = express.Router();

router.get("/", getElections);
router.get("/:id", getElectionById);

export default router;
