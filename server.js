require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const API_KEY = process.env.API_KEY;

// ✅ Weather route
app.get('/api/weather/:city', async (req, res) => {
  const city = req.params.city;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    console.log('API URL:', url);

    const response = await axios.get(url);
    const data = response.data;

    const weather = {
      city: data.name,
      country: data.sys.country,
      temperature: data.main.temp,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      wind: data.wind.speed
    };

    res.json(weather);
  } catch (err) {
    console.error('Error fetching weather:', err.message);
    res.status(404).json({ error: 'City not found or API error' });
  }
});

// ✅ Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
