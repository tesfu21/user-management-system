const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "user_management",
  port: 3306,
});

module.exports = db;

