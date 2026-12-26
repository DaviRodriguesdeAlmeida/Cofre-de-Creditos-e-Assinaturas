const { Pool } = require("pg");
require("dotenv").config()

const isRemoteDb =
  process.env.NODE_ENV === "production" ||
  process.env.DATABASE_URL?.includes("supabase");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isRemoteDb ? { rejectUnauthorized: false } : false,
});

module.exports = pool;