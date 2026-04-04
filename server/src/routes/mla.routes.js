import express from "express";
import { getMLAs } from "../controllers/mla.controller.js";

const router = express.Router();

router.get("/", getMLAs);

export default router;