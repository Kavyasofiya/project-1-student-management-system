const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Kavyasofiya@1507",
  database: "student"
});

connection.connect((err) => {
  if (err) {
    console.log("Database connection error:", err.message);
  } else {
    console.log("DB Connected");
  }
});

module.exports = connection;