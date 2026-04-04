import { pool as db } from "../db/index.js";

// GET /electionContests
export const getElectionContests = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM Election_Contest");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching electionContests:", error);
    res.status(500).json({ error: "Failed to fetch electionContests" });
  }
};

// GET /electionContests/:id
export const getElectionContestById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM Election_Contest WHERE contest_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "ElectionContest not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching electionContest with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch electionContest details" });
  }
};
