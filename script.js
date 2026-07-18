const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const message = document.getElementById("message");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    message.textContent = "Loading weather...";

    try {

        // Find the city
        const locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!locationResponse.ok) {
            throw new Error("Location error");
        }

        const locationData = await locationResponse.json();

        if (!locationData.results || locationData.results.length === 0) {
            throw new Error("City not found");
        }

        const location = locationData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Get weather
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
        );

        if (!weatherResponse.ok) {
            throw new Error("Weather error");
        }

        const weatherData = await weatherResponse.json();

        cityName.textContent =
            `${location.name}, ${location.country}`;

        temperature.textContent =
            `🌡️ Temperature: ${weatherData.current.temperature_2m} °C`;

        humidity.textContent =
            `💧 Humidity: ${weatherData.current.relative_humidity_2m} %`;

        wind.textContent =
            `💨 Wind Speed: ${weatherData.current.wind_speed_10m} km/h`;

        message.textContent = "";

    } catch (error) {

        console.log(error);

        message.textContent =
            "Unable to find the city. Please try again.";

        cityName.textContent = "City Name";

        temperature.textContent =
            "🌡️ Temperature: -- °C";

        humidity.textContent =
            "💧 Humidity: -- %";

        wind.textContent =
            "💨 Wind Speed: -- km/h";
    }
}