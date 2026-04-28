-- ─────────────────────────────────────────────────────────────────────────────
-- DTR Andales - Full Database Export
-- Database: dtr_andales
-- Generated: 2026-04-21
-- ─────────────────────────────────────────────────────────────────────────────
 
-- Create and select the database
CREATE DATABASE IF NOT EXISTS dtr_andales
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
 
USE dtr_andales;
 
-- ─── Table: dtr_records ───────────────────────────────────────────────────────
DROP TABLE IF EXISTS dtr_records;
 
CREATE TABLE dtr_records (
  id          INT           NOT NULL AUTO_INCREMENT,
  record_date DATE          NOT NULL,
  time_in     TIME          NULL DEFAULT NULL,
  time_out    TIME          NULL DEFAULT NULL,
  hours_total VARCHAR(20)   NULL DEFAULT NULL,
  mood        VARCHAR(50)   NULL DEFAULT NULL,
  notes       TEXT          NULL DEFAULT NULL,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_record_date (record_date)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;
 
-- ─── Sample data (optional, delete if not needed) ────────────────────────────
-- INSERT INTO dtr_records (record_date, time_in, time_out, hours_total, mood, notes)
-- VALUES
--   ('2026-04-21', '08:00:00', '17:00:00', '8h', '😊 Good', 'First day using the DTR system.'),
--   ('2026-04-22', '08:00:00', '12:00:00', '4h', '🌟 Great', 'AM half day.');
 
-- ─── Verify ───────────────────────────────────────────────────────────────────
SELECT 'dtr_andales database and dtr_records table created successfully.' AS status;