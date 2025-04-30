import dotenv from "dotenv";
dotenv.config();
import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

app.get("/", (req, res) => {
  res.send("Hello CodeSandbox!");
});

app.get("/weather", async (req, res) => {
  try {
    const city = req.query.city || "New York";

    const weatherRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: OPENWEATHER_API_KEY,
          units: "metric",
        },
      }
    );

    res.json({
      city: weatherRes.data.name,
      temperature: weatherRes.data.main.temp,
      description: weatherRes.data.weather[0].description,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Failed to fetch weather data.");
  }
});

app.listen(port, () => {
  console.log(`Sandbox listening on port ${port}`);
});
