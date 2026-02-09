require("dotenv").config();
const { Pool } = require("pg");

const password = process.env.PASSWORD 
const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: password,
  database: "authdb",
  port: 5432,
});

module.exports = pool;
