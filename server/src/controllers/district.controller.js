import { pool as db } from "../db/index.js";

// GET /districts
export const getDistricts = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM District");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching districts:", error);
    res.status(500).json({ error: "Failed to fetch districts" });
  }
};

// GET /districts/:id
export const getDistrictById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM District WHERE district_id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "District not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(`Error fetching district with id ${id}:`, error);
    res.status(500).json({ error: "Failed to fetch district details" });
  }
};
