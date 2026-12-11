
const weatherCard = document.querySelector(".weather-card");

async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();
    const error = document.getElementById("error");

    weatherCard.style.display = "none";
    error.innerText = "";

    if (city === "") {
        error.innerText = "Please enter a city name!";
        return;
    }

    try {

        
        const locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const locationData = await locationResponse.json();

        if (!locationData.results) {
            throw new Error("City not found!");
        }

        const place = locationData.results[0];

     
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code,is_day&timezone=auto`
        );

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

      
        const weatherCodes = {
            0: "Clear sky",
            1: "Mainly clear",
            2: "Partly cloudy",
            3: "Cloudy",
            45: "Fog",
            48: "Fog",
            51: "Drizzle",
            53: "Drizzle",
            55: "Drizzle",
            61: "Rain",
            63: "Rain",
            65: "Heavy rain",
            71: "Snow",
            73: "Snow",
            75: "Heavy snow",
            80: "Rain showers",
            81: "Rain showers",
            82: "Heavy rain showers",
            95: "Thunderstorm",
            96: "Thunderstorm",
            99: "Heavy thunderstorm"
        };

       
        const weatherIcons = {
            0: "01",
            1: "01",
            2: "02",
            3: "04",
            45: "50",
            48: "50",
            51: "09",
            53: "09",
            55: "09",
            61: "10",
            63: "10",
            65: "10",
            71: "13",
            73: "13",
            75: "13",
            80: "09",
            81: "09",
            82: "09",
            95: "11",
            96: "11",
            99: "11"
        };

        document.getElementById("city").innerText =
            `${place.name}, ${place.country}`;

        document.getElementById("date").innerText =
            new Date(current.time).toLocaleString();

        document.getElementById("temperature").innerText =
            `${Math.round(current.temperature_2m)}°C`;

        document.getElementById("description").innerText =
            weatherCodes[current.weather_code] || "Unknown weather";


        const iconCode = weatherIcons[current.weather_code] || "01";
        const dayOrNight = current.is_day ? "d" : "n";

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${iconCode}${dayOrNight}@2x.png`;

        document.getElementById("humidity").innerText =
            `${current.relative_humidity_2m}%`;

        document.getElementById("wind").innerText =
            `${current.wind_speed_10m} km/h`;

        document.getElementById("feels").innerText =
            `${Math.round(current.apparent_temperature)}°C`;

        weatherCard.style.display = "block";

    } catch (err) {

        error.innerText = "City not found! Please try again.";

    }
}


document.getElementById("cityInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
