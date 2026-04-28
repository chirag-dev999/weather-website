exports.handler = async function(event) {
  const city = event.queryStringParameters.city;
  const API_KEY = process.env.WEATHER_API_KEY;  // This is safe now
  
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    return {
      statusCode: 200,
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch weather" })
    };
  }
};