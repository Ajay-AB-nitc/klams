import { pool as db } from "../db/index.js";

// GET /coalitions
export const getCoalitions = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM Coalition");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching coalitions:", error);
    res.status(500).json({ error: "Failed to fetch coalitions" });
  }
};

// GET /coalitions/:id
export const getCoalitionById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM Coalition WHERE coalition_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Coalition not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching coalition with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch coalition details" });
  }
};
