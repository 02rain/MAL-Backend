import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;
const BASE_URL = "https://api.jikan.moe/v4";

app.use(cors());
app.use(express.json());

app.get("/api/anime/:id/details", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${BASE_URL}/anime/${id}`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch anime details" });
  }
});

app.get("/api/anime/:id/characters", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${BASE_URL}/anime/${id}/characters`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch anime characters" });
  }
});

app.get("/api/anime/:id/episodes", async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${BASE_URL}/anime/${id}/episodes`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch anime episodes" });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Page not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
