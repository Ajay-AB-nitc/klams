import { getMLAs } from "./src/controllers/mla.controller.js";
const req = {};
const res = { json: (data) => console.log("Success:", data) };
getMLAs(req, res).catch(e => console.error("Error:", e)).then(() => process.exit(0));
