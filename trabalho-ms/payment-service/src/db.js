const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "admin",
  password: "admin",
  database: "payments",
  port: 5432,
});

module.exports = pool;
``