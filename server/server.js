console.log('HELLO');


const express = require("express");

const cors = require("cors");

const app = express();
const PORT = 8000;
const BASE_URL = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
const KEY = process.env.KEY;

app.use(cors({ origin: "http://localhost:5173" }));

app.get("/api", async (req, res) => {
  const city = req.query.city || "Edmonton"; //grabs the city or Edmonton defauilt
  const url = `${BASE_URL}${city}?unitGroup=metric&key=${KEY}&contentType=json&include=hours`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (response.ok) {
      res.json(data);
    } else {
      res.status(response.status).json({ error: data.message });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch weather API data" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
