import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import whatsappRoutes from "./routes/whatsappRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: "*" }));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Mount routes
app.use("/api/whatsapp", whatsappRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("WhatsApp Backend is running correctly");
});

// Error handler (important for debugging)
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
