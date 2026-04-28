import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);
dotenv.config({ path: join(__dirname, ".env") });

import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ─── DB Connection Pool ───────────────────────────────────────────────────────
const pool = mysql.createPool({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// ─── GET all records ──────────────────────────────────────────────────────────
app.get("/api/records", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM dtr_records");
    const records = {};
    rows.forEach((row) => {
      const key = row.record_date.toLocaleDateString("en-CA"); // returns YYYY-MM-DD in local time
      records[key] = {
        timeIn:  row.time_in  ? row.time_in.slice(0, 5)  : "",
        timeOut: row.time_out ? row.time_out.slice(0, 5) : "",
        mood:    row.mood  || "",
        note:    row.notes || "",
      };
    });
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── POST save/update a record ────────────────────────────────────────────────
app.post("/api/records", async (req, res) => {
  const { date, timeIn, timeOut, mood, note } = req.body;
  const hours = computeHours(timeIn, timeOut);
  try {
    await pool.query(
      `INSERT INTO dtr_records (record_date, time_in, time_out, hours_total, mood, notes)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         time_in     = VALUES(time_in),
         time_out    = VALUES(time_out),
         hours_total = VALUES(hours_total),
         mood        = VALUES(mood),
         notes       = VALUES(notes),
         updated_at  = CURRENT_TIMESTAMP`,
      [date, timeIn || null, timeOut || null, hours, mood || null, note || null]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── DELETE a record ──────────────────────────────────────────────────────────
app.delete("/api/records/:date", async (req, res) => {
  try {
    await pool.query("DELETE FROM dtr_records WHERE record_date = ?", [req.params.date]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Helper ───────────────────────────────────────────────────────────────────
function computeHours(timeIn, timeOut) {
  if (!timeIn || !timeOut) return null;
  const [ih, im] = timeIn.split(":").map(Number);
  const [oh, om] = timeOut.split(":").map(Number);
  const inMins  = ih * 60 + im;
  const outMins = oh * 60 + om;
  let diff = outMins - inMins;
  if (diff <= 0) return null;
  if (inMins <= 720 && outMins >= 780) diff -= 60;
  if (diff <= 0) return null;
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `${h}h${m > 0 ? ` ${m}m` : ""}`;
}

app.listen(3001, () => console.log("DTR API running on http://localhost:3001"));