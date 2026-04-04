import express from "express";
import {
  getParties,
  getPartyById,
} from "../controllers/party.controller.js";

const router = express.Router();

router.get("/", getParties);
router.get("/:id", getPartyById);

export default router;
