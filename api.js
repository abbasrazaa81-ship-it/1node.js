app.get("/user", (req, res) => {
  res.json({ name: "Abbas" });
});

// SQL Database (MySQL) //
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "test"
});

db.connect();

db.query("SELECT * FROM users", (err, result) => {
  console.log(result);
});

// create Table (SQL) //
db.query(`
  CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100)
  )
`);

// MangoDB (NoSQL) //
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/app");

// Schema & Model //
const userSchema = new mongoose.Schema({
  name: String
});

const User = mongoose.model("User", userSchema);

// retry logic (API calls)
async function retry(fn, times) {
  try {
    return await fn();
  } catch (e) {
    if (times === 0) throw e;
    return retry(fn, times - 1);
  }
}