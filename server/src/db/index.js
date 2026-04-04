import pkg from "pg";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Find the .env file at klams/server/.env (two directories up from src/db/index.js)
dotenv.config({ path: path.join(__dirname, "../../.env") });

const { Pool } = pkg;
console.log("Loaded DATABASE_URL:", process.env.DATABASE_URL);  
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // required for Neon
});
