import { pool as db } from "../db/index.js";

// GET /electionResults
export const getElectionResults = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM Election_Result");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching electionResults:", error);
    res.status(500).json({ error: "Failed to fetch electionResults" });
  }
};

// GET /electionResults/:id
export const getElectionResultById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM Election_Result WHERE result_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "ElectionResult not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching electionResult with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch electionResult details" });
  }
};
