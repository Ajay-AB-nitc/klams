import express from "express";
import {
  getConstituencies,
  getConstituencyById,
} from "../controllers/constituency.controller.js";

const router = express.Router();

router.get("/", getConstituencies);
router.get("/:id", getConstituencyById);

export default router;
