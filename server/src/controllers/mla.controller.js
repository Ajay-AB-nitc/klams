import { pool } from "../db/index.js";

export const getMLAs = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM mla ORDER BY name");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching MLAs:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getMLAById = async (req, res) => {
  try {
    const { id } = req.params;
const query = `
SELECT 
    m.mla_id,
    m.name AS mla_name,
    m.gender,
    m.date_of_birth,
    p.name AS party,
    p.abbreviation AS party_abbr,
    co.name AS coalition,
    c.name AS constituency,
    d.name AS district,
    mt.start_year,
    mt.end_year,
    e.year AS election_year
FROM MLA m
JOIN MLA_Term mt ON mt.mla_id = m.mla_id
JOIN Party p ON p.party_id = mt.party_id
JOIN Constituency c ON c.constituency_id = mt.constituency_id
JOIN District d ON d.district_id = c.district_id
JOIN Election e ON e.election_id = mt.election_id
LEFT JOIN Coalition_Party cp ON cp.party_id = p.party_id
LEFT JOIN Coalition co ON co.coalition_id = cp.coalition_id
WHERE m.mla_id = $1
ORDER BY mt.start_year;
`;

    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "MLA not found" });
    }
    
    const mlaData = {
      mla_id: result.rows[0].mla_id,
      name: result.rows[0].mla_name,
      gender: result.rows[0].gender,
      date_of_birth: result.rows[0].date_of_birth,
      terms: result.rows.map(row => ({
        party: row.party,
        party_abbr: row.party_abbr,
        coalition: row.coalition,
        constituency: row.constituency,
        district: row.district,
        start_year: row.start_year,
        end_year: row.end_year,
        election_year: row.election_year
      }))
    };
    
    res.json(mlaData);
  } catch (error) {
    console.error("Error fetching MLA:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};