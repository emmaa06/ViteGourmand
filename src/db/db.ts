import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

// Configuration de la connexion
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "postgres",
  password: "Emma151096",
  port: 5432,
});

export const db = drizzle(pool);
