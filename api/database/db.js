const { Pool } = require("pg");
require("dotenv").config()

const connection = () => {
    if (!this.pgPool) {
      this.pgPool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.NODE_ENV === "production"
          ? { rejectUnauthorized: false }
          : false,
      });
    }
    return this.pgPool;
}



module.exports = connection;