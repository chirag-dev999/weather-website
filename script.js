const form = document.getElementById("searchForm");
const input = document.getElementById("SearchBar");

async function getWeather(city) {
  try {
    let url = `/.netlify/functions/weather?city=${city}`;
    let response = await fetch(url);
    let data = await response.json();
    if (data.cod === "404") {
      document.getElementById("data").innerHTML =
        `<p>City not found. Try again.</p>`;
      return;
    }
    document.getElementById("data").innerHTML = `
  <h2>${data.name}</h2>
  <p>Temperature: ${data.main.temp} °C</p>
  <p>Humidity: ${data.main.humidity}%</p>
  <p>Weather: ${data.weather[0].description}</p>
  <p>Wind speed: ${data.wind.speed} m/s</p>
  `;
  } catch (error) {
    document.getElementById("data").innerHTML =
      `<p>Network error. Please try again.</p>`;
  }
}
async function getForecast(city) {
  try {
    // Use consistent path (lowercase recommended)
    let url = `/.netlify/functions/forecast?city=${city}`;
    let response = await fetch(url);
    let data = await response.json();

    let forecastHtml = "";

    for (let i = 0; i < data.forecast.forecastday.length; i++) {
      const day = data.forecast.forecastday[i];
      forecastHtml += `
        <div class="forecast-card">
          <h3 id="Date">${day.date}</h3>
          <p>🌡️ Avg: ${day.day.avgtemp_c}°C</p>
          <p>📈 Max: ${day.day.maxtemp_c}°C</p>
          <p>📉 Min: ${day.day.mintemp_c}°C</p>
          <p>☁️ ${day.day.condition.text}</p>
          <p>💨 Wind: ${day.day.maxwind_kph} km/h</p>
        </div>
      `;
    }
    document.getElementById("ForeCast").innerHTML = forecastHtml;
    const cards = document.querySelectorAll(".forecast-card");
    cards.forEach((card) => card.classList.add("card"));
  } catch (error) {
    console.error("Forecast error:", error);
    document.getElementById("ForeCast").innerHTML =
      "<p>Forecast unavailable</p>";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let city = input.value;
  setTimeout(() => {
    getWeather(city);
    getForecast(city);
  }, 500);
});
