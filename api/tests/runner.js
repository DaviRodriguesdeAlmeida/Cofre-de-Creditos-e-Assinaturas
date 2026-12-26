// tests/runner.js
const db = require("../database/db");

const SHOW_ALL_CLI =
  process.argv.includes("--all") || process.env.SHOW_ALL === "true";

const runModelCheck = async (label, fn, ...args) => {
  const startedAt = Date.now();
  const config = typeof label === "object" ? label : { label };
  const mostrarTudo = config.mostrarTudo ?? SHOW_ALL_CLI;

  try {
    const result = await fn(...args);
    const data = mostrarTudo ? result : (result?.rows ?? result);
    console.log(`[OK] ${config.label} (${Date.now() - startedAt}ms)`);
    console.dir(data, { depth: null });
    return data;
  } catch (err) {
    console.error(`[FAIL] ${config.label} (${Date.now() - startedAt}ms)`);
    console.error(err);
    process.exitCode = 1;
  }
};

const closePool = async () => {
  const pool = typeof db === "function" ? db() : db;
  if (pool?.end) await pool.end();
};

module.exports = { runModelCheck, closePool };
