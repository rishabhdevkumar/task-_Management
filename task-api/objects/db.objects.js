
const mysql = require("mysql2/promise");
require("dotenv").config(); 

async function get_connection() {
  const con = await mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    port: process.env.DB_PORT,
  });
  return con;
}

module.exports = get_connection;





