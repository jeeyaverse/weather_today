const form = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const resultDiv = document.getElementById('weather-result');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  resultDiv.innerHTML = 'Loading...';

  try {
    const res = await fetch(`/api/weather/${encodeURIComponent(city)}`);
    console.log('Response status:', res.status);
    const data = await res.json();
    console.log('Data received:', data);

    if (data.error) {
      resultDiv.innerHTML = data.error;
    } else {
      resultDiv.innerHTML = `
        <h2>${data.city}, ${data.country}</h2>
        <img src="https://openweathermap.org/img/wn/${data.icon}@2x.png" />
        <p><strong>${data.temperature}°C</strong></p>
        <p>${data.description}</p>
        <p>💧 Humidity: ${data.humidity}%</p>
        <p>🌬️ Wind: ${data.wind} m/s</p>
      `;
    }
  } catch {
    resultDiv.innerHTML = '<p>Something went wrong. Try again!</p>';
  }
});

