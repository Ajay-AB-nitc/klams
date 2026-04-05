import { pool as db } from "../db/index.js";

// GET /constituencies
export const getConstituencies = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT c.constituency_id, c.name, d.name AS district, c.created_year, c.dissolved_year
      FROM Constituency c
      JOIN District d ON c.district_id = d.district_id
      ORDER BY c.name
    `);
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching constituencies:", error);
    res.status(500).json({ error: "Failed to fetch constituencies" });
  }
};

// GET /constituencies/:id
export const getConstituencyById = async (req, res) => {
  const { id } = req.params;
  try {
    // 1. Fetch details
    const constResult = await db.query(`
      SELECT c.constituency_id, c.name, d.name AS district, c.created_year, c.dissolved_year
      FROM Constituency c
      JOIN District d ON c.district_id = d.district_id
      WHERE c.constituency_id = $1
    `, [id]);

    if (constResult.rows.length === 0) {
      return res.status(404).json({ error: "Constituency not found" });
    }

    const details = constResult.rows[0];

    // 2. Fetch Historical Timeline of MLAs
    const timelineResult = await db.query(`
      SELECT 
          e.year AS election_year,
          m.name AS mla_name,
          p.name AS party,
          mt.start_year,
          mt.end_year
      FROM MLA_Term mt
      JOIN MLA m ON mt.mla_id = m.mla_id
      JOIN Party p ON mt.party_id = p.party_id
      JOIN Election e ON mt.election_id = e.election_id
      WHERE mt.constituency_id = $1
      ORDER BY e.year DESC
    `, [id]);

    res.json({
      details: details,
      mlas: timelineResult.rows
    });
  } catch (error) {
    console.error(`Error fetching constituency with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch constituency details" });
  }
};
