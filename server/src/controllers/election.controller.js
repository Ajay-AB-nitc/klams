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
    const electionResult = await pool.query(
      "SELECT election_id, year, type FROM Election WHERE election_id = $1",
      [id]
    );

    if (electionResult.rows.length === 0) {
      return res.status(404).json({ error: "Election not found" });
    }

    const details = electionResult.rows[0];

    const winnersResult = await pool.query(`
      SELECT 
          c.name AS constituency, 
          cand.name AS candidate_name, 
          p.name AS party, 
          coal.name AS coalition, 
          er.votes
      FROM Election_Contest ec
      JOIN Constituency c ON ec.constituency_id = c.constituency_id
      JOIN Election_Result er ON ec.contest_id = er.contest_id
      JOIN Candidate cand ON er.candidate_id = cand.candidate_id
      JOIN Party p ON cand.party_id = p.party_id
      LEFT JOIN Coalition_Party cp ON p.party_id = cp.party_id
      LEFT JOIN Coalition coal ON cp.coalition_id = coal.coalition_id
      WHERE ec.election_id = $1
      AND er.votes = (
          SELECT MAX(votes) 
          FROM Election_Result 
          WHERE contest_id = ec.contest_id
      )
      ORDER BY c.name;
    `, [id]);

    res.json({
      details: details,
      results: winnersResult.rows
    });
  } catch (error) {
    console.error(`Error fetching election with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch election details" });
  }
};
