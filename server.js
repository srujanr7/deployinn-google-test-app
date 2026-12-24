const express = require("express");
const { Pool } = require("pg");
const app = express();
const db = new Pool({ connectionString: process.env.DATABASE_URL });
app.get("/", async (_req, res) => {
  try {
    await db.query("insert into visits default values");
    const { rows } = await db.query("select count(*)::int as n from visits");
    console.log("visit", rows[0].n);
    res.send(`<h1>It works on Google</h1><p>Visits saved in the database: ${rows[0].n}</p>`);
  } catch (e) { console.error(e.message); res.status(500).send("The page works, but the database didn't answer."); }
});
app.listen(process.env.PORT || 3000, "0.0.0.0", () => console.log("listening"));
