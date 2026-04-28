exports.handler = async function (event) {
  const city = event.queryStringParameters.city;  // Get city from URL
  const API_KEY = process.env.FORECAST_KEY;       // Your WeatherAPI key

  // Fix: Use the city variable, not the string "city"
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3&aqi=no&alerts=no`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    return {
      statusCode: 200,
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch weather forecast" }),
    };
  }
};