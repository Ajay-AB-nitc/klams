import { pool } from "../db/index.js";

export const getMLAs = async (req, res) => {
  const result = await pool.query("SELECT * FROM mlas");
  console.log(result.rows);
  res.json(result.rows);
};