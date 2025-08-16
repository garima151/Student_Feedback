const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");


const app = express();
app.use(cors());
app.use(express.json());

// DB Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",   // your MySQL username
  password: "Amirag@2004", // your MySQL password
  database: "STUDENT_FEEDBACK"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected...");
});



// Serve frontend (index.html, style.css, script.js)
app.use(express.static(path.join(__dirname, "../frontend")));




// POST feedback
app.post("/feedback", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql = "INSERT INTO feedbacks (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) throw err;
    res.json({ success: true, message: "Feedback submitted!" });
  });
});

// GET all feedback
app.get("/feedbacks", (req, res) => {
  const sql = "SELECT * FROM feedbacks ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.listen(5001, () => {
  console.log("Server running on http://localhost:5001");
});
