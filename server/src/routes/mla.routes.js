import express from "express";
import { getMLAs, getMLAById } from "../controllers/mla.controller.js";

const router = express.Router();

router.get("/", getMLAs);
router.get("/:id", getMLAById);

export default router;