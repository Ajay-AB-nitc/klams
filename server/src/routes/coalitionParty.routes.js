import express from "express";
import {
  getCoalitionParties,
  getCoalitionPartyById,
} from "../controllers/coalitionParty.controller.js";

const router = express.Router();

router.get("/", getCoalitionParties);
router.get("/:id", getCoalitionPartyById);

export default router;
