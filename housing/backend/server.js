// server.js (ESM)
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

const ADMIN_USER = {
  email: "admin@test.com",
  password: "admin123",
};
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

  if (!token) return res.status(401).json({ error: "Access denied" });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
}

dotenv.config();
const app = express();

// 🔎 log every request so you know which server is answering
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// ✅ manual CORS headers for ALL responses + handle preflight
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.header("Access-Control-Allow-Credentials", "true");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.use(express.json());

// --- Mongoose ---
await mongoose.connect(process.env.MONGO_URI, {});

// --- Model ---
import mongoosePkg from "mongoose";
const { Schema, model } = mongoosePkg;
const Property = model(
  "Property",
  new Schema({
    title: String,
    price: Number,
    location: String,
    image: String,
    description: String,
  })
);

// --- Routes ---
app.get("/api/properties", async (_req, res) => {
  const properties = await Property.find();
  res.json(properties);
});

app.get("/api/properties/:id", async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ error: "Property not found" });
  res.json(property);
});

app.post("/api/properties", authenticateToken, async (req, res) => {
  try {
    const { title, price, location, image, description } = req.body;

    if (!title || !price || !location || !image || !description) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const property = new Property({ title, price, location, image, description });
    await property.save();

    res.status(201).json(property);
  } catch (err) {
    console.error("Error adding property:", err);
    res.status(500).json({ error: "Failed to add property" });
  }
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (email === ADMIN_USER.email && password === ADMIN_USER.password) {
    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });
    return res.json({ token });
  }
  res.status(401).json({ error: "Invalid credentials" });
});


const PORT = process.env.PORT || 5050;
app.listen(PORT, () =>
  console.log(`🚀 Server ${process.pid} listening on http://localhost:${PORT}`)
);
