import { pool as db } from "../db/index.js";

// GET /coalitionParties
export const getCoalitionParties = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM Coalition_Party");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching coalitionParties:", error);
    res.status(500).json({ error: "Failed to fetch coalitionParties" });
  }
};

// GET /coalitionParties/:id
export const getCoalitionPartyById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM Coalition_Party WHERE coalition_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "CoalitionParty not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching coalitionParty with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch coalitionParty details" });
  }
};
