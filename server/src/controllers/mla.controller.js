import { pool } from "../db/index.js";

export const getMLAs = async (req, res) => {
  try {
    console.log("getMlas called");
    const result = await pool.query("SELECT * FROM mla ORDER BY name");
    console.log("getMlas got query");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching MLAs:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getMLAById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM mla WHERE mla_id = $1", [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "MLA not found" });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching MLA:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};