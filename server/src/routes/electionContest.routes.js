import express from "express";
import {
  getElectionContests,
  getElectionContestById,
} from "../controllers/electionContest.controller.js";

const router = express.Router();

router.get("/", getElectionContests);
router.get("/:id", getElectionContestById);

export default router;
