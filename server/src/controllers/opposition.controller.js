import { pool as db } from "../db/index.js";

// GET /oppositions
export const getOppositions = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM Opposition");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching oppositions:", error);
    res.status(500).json({ error: "Failed to fetch oppositions" });
  }
};

// GET /oppositions/:id
export const getOppositionById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM Opposition WHERE opposition_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Opposition not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching opposition with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch opposition details" });
  }
};
