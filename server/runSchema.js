import { pool } from "./src/db/index.js";
import fs from "fs";

const sql = fs.readFileSync("./src/db/schema.sql").toString();

pool.query(sql)
  .then(() => {
    console.log("Schema created");
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });