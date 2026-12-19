import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import recipeRoutes from "./routes/recipeRoutes.js";

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/generated", express.static(path.join(__dirname, "generated")));
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to SwaadSutra AI Backend!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SwaadSutra backend is running.",
  });
});

app.use("/api/recipes", recipeRoutes);

app.use((error, req, res, next) => {
  console.error("Server error:", error);

  res.status(400).json({
    success: false,
    message: error.message || "Something went wrong.",
  });
});

app.listen(PORT, () => {
  console.log(`SwaadSutra backend running on http://localhost:${PORT}`);
});
