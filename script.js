const ApiKey = "9d637835ed3bbbd7d62f1445b8f7d12f";

const form = document.getElementById("searchForm");
const input = document.getElementById("SearchBar");

async function getWeather(city) {
  try {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${ApiKey}&units=metric`;
    let response = await fetch(url);
    let data = await response.json();
    if (data.cod === "404"){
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

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let city = input.value;
  setTimeout(() => {
    getWeather(city);
  }, 500);
});
