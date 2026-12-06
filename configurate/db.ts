import { Pool } from "pg";
import { requireEnv } from "./env";

const pool = new Pool({
  user: requireEnv("PGUSER"),
  password: requireEnv("PGPASSWORD"),
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5432),
  database: requireEnv("PGDATABASE"),
});

// Without this handler an idle client losing its connection (PostgreSQL
// restart, server reboot) emits an unhandled 'error' and kills the process.
pool.on("error", (error) => {
  console.error(
    "PostgreSQL: idle connection lost, pool will reconnect:",
    error.message,
  );
});

export = pool;
