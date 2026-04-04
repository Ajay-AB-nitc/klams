import { pool as db } from "../db/index.js";

// GET /constituencies
export const getConstituencies = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM Constituency");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching constituencies:", error);
    res.status(500).json({ error: "Failed to fetch constituencies" });
  }
};

// GET /constituencies/:id
export const getConstituencyById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM Constituency WHERE constituency_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Constituency not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching constituency with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch constituency details" });
  }
};
