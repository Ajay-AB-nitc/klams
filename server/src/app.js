import express from "express";
import cors from "cors";
import mlaRoutes from "./routes/mla.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/mlas", mlaRoutes);

export default app;