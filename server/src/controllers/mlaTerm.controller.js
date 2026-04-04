import { pool as db } from "../db/index.js";

// GET /mlaTerms
export const getMlaTerms = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM MLA_Term");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching mlaTerms:", error);
    res.status(500).json({ error: "Failed to fetch mlaTerms" });
  }
};

// GET /mlaTerms/:id
export const getMlaTermById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM MLA_Term WHERE term_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "MlaTerm not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching mlaTerm with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch mlaTerm details" });
  }
};
