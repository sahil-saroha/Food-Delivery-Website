const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

// ===== Middleware =====
app.use(cors());
app.use(bodyParser.json()); // Parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // Parse form data

// Path to users.json file
const usersFile = path.join(__dirname, "users.json");

// Helper: read users from file
function readUsers() {
    if (!fs.existsSync(usersFile)) return [];
    const data = fs.readFileSync(usersFile, "utf-8");
    return JSON.parse(data);
}

// Helper: write users to file
function writeUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// ===== Routes =====

// Signup
app.post("/signup", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.json({ success: false, message: "Username and password required" });
    }

    const users = readUsers();
    const existingUser = users.find(u => u.username === username);

    if (existingUser) {
        return res.json({ success: false, message: "User already exists" });
    }

    users.push({ username, password });
    writeUsers(users);

    res.json({ success: true, message: "Signup successful!" });
});

// Login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.json({ success: false, message: "Username and password required" });
    }

    const users = readUsers();
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
        res.json({ success: true, message: "Login successful!" });
    } else {
        res.json({ success: false, message: "Invalid username or password" });
    }
});

// ===== Start Server =====
app.listen(PORT, () => {
    console.log(`✅ Backend running at http://localhost:${PORT}`);
});
