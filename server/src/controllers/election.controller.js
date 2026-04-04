import { pool } from "../db/index.js";

// GET /elections
export const getElections = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT election_id, year, type FROM Election ORDER BY year DESC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching elections:", error);
    res.status(500).json({ error: "Failed to fetch elections" });
  }
};

// GET /elections/:id
export const getElectionById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "SELECT election_id, year, type FROM Election WHERE election_id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Election not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching election with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch election details" });
  }
};
