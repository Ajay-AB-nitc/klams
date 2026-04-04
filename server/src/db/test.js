import { pool } from "./index.js";

const res = await pool.query("SELECT * FROM mlas");
console.log(res.rows);
process.exit(0);