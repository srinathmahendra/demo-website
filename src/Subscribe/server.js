const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// === MySQL Connection (XAMPP) ===
// If your XAMPP MySQL uses default settings: host 127.0.0.1, port 3306, user root, no password
const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "",        // put your root password if you have set one
  database: "subscribers_db",
  port: 3306
});

db.connect((err) => {
  if (err) {
    console.error("MySQL connection error:", err);
    process.exit(1);
  }
  console.log("✅ Connected to MySQL (XAMPP)");
});

// API route to save subscriber
app.post("/subscribe", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email is required" });

  const sql = "INSERT INTO subscribers (email) VALUES (?)";
  db.query(sql, [email], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(200).json({ message: "Email already subscribed" });
      }
      console.error("DB error:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(200).json({ message: "Subscribed successfully" });
  });
});

// Simple health check
app.get("/", (req, res) => res.send("Subscribe backend is running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
