import { pool as db } from "../db/index.js";

// GET /candidates
export const getCandidates = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM Candidate");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching candidates:", error);
    res.status(500).json({ error: "Failed to fetch candidates" });
  }
};

// GET /candidates/:id
export const getCandidateById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM Candidate WHERE candidate_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Candidate not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching candidate with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch candidate details" });
  }
};
