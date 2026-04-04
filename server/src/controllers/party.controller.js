import { pool as db } from "../db/index.js";

// GET /parties
export const getParties = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM Party");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching parties:", error);
    res.status(500).json({ error: "Failed to fetch parties" });
  }
};

// GET /parties/:id
export const getPartyById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM Party WHERE party_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Party not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching party with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch party details" });
  }
};
