import { pool as db } from "../db/index.js";

// GET /governments
export const getGovernments = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT g.government_id, g.start_year, g.end_year, m.name AS chief_minister, c.name AS coalition
      FROM Government g
      JOIN MLA m ON g.chief_minister_id = m.mla_id
      JOIN Coalition c ON g.coalition_id = c.coalition_id
      ORDER BY g.start_year DESC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching governments:", error);
    res.status(500).json({ error: "Failed to fetch governments" });
  }
};

// GET /governments/:id
export const getGovernmentById = async (req, res) => {
  const { id } = req.params;
  try {
    // 1. Fetch details
    const govResult = await db.query(`
      SELECT g.government_id, g.start_year, g.end_year, 
             m.name AS chief_minister, m.mla_id AS chief_minister_id,
             c.name AS coalition, g.election_id, g.coalition_id
      FROM Government g
      JOIN MLA m ON g.chief_minister_id = m.mla_id
      JOIN Coalition c ON g.coalition_id = c.coalition_id
      WHERE g.government_id = $1
    `, [id]);

    if (govResult.rows.length === 0) {
      return res.status(404).json({ error: "Government not found" });
    }

    const government = govResult.rows[0];

    // 2. Fetch MLAs belonging to this government's coalition
    const mlasResult = await db.query(`
      SELECT mt.mla_id, m.name, p.name AS party_name, c.name AS constituency_name
      FROM MLA_Term mt
      JOIN MLA m ON mt.mla_id = m.mla_id
      JOIN Party p ON mt.party_id = p.party_id
      JOIN Constituency c ON mt.constituency_id = c.constituency_id
      JOIN Coalition_Party cp ON mt.party_id = cp.party_id
      WHERE mt.election_id = $1 AND cp.coalition_id = $2
    `, [government.election_id, government.coalition_id]);

    res.json({
      details: government,
      mlas: mlasResult.rows
    });
  } catch (error) {
    console.error(`Error fetching government with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch government details" });
  }
};
