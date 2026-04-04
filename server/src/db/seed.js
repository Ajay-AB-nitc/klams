import { pool } from "./index.js";

const data = [
  ["Pinarayi Vijayan", "Dharmadam", "CPI(M)", "Kannur", 2021],
  ["V D Satheesan", "Paravur", "INC", "Ernakulam", 2021],
  ["K K Shailaja", "Mattannur", "CPI(M)", "Kannur", 2021],
  ["Ramesh Chennithala", "Haripad", "INC", "Alappuzha", 2021],
  ["K Surendran", "Manjeshwar", "BJP", "Kasaragod", 2021]
];

async function seed() {
  for (const row of data) {
    await pool.query(
      "INSERT INTO mlas (name, constituency, party, district, year) VALUES ($1,$2,$3,$4,$5)",
      row
    );
  }

  console.log("Dummy data inserted");
  process.exit(0);
}

seed();