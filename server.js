/*
* THIS FILE IS NO LONGER USED
* The application now runs entirely as a frontend with no backend requirements.
* Login is simulated and will work with any credentials.
* This file is kept for reference only.
*/

const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

// Database connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Chinmu@123",
    database: "login",
});

db.connect((err) => {
    if (err) {
        console.error("Database connection error:", err.message);
        return;
    }
    console.log("Connected to the database");
});

// Simple Login (without hashing)
app.post("/login", (req, res) => {
    const { username, password, role } = req.body;

    if (!username || !password || !role) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const query = "SELECT * FROM users WHERE username = ? AND password = ? AND role = ?";
    db.query(query, [username, password, role], (err, results) => {
        if (err) {
            console.error("Database query error:", err.message);
            return res.status(500).json({ message: "Database error" });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        res.json({ message: "Login successful" });
    });
});

// Add product to inventory
app.post("/inventory", (req, res) => {
    const { productName, productQuantity, productCategory, productPrice } = req.body;

    if (!productName || !productQuantity || !productCategory || !productPrice) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const query = "INSERT INTO inventory (product_name, quantity, category, price) VALUES (?, ?, ?, ?)";
    db.query(query, [productName, productQuantity, productCategory, productPrice], (err, result) => {
        if (err) {
            console.error("Database insertion error:", err.message);
            return res.status(500).json({ message: "Database error" });
        }
        res.json({ message: "Product added successfully" });
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
