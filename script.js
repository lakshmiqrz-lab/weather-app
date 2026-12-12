
const weatherCard = document.querySelector(".weather-card");

const API_KEY = "5b4bee0ba241d092159faf007e166080";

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

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        document.getElementById("city").innerText =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("date").innerText =
            new Date(data.dt * 1000).toLocaleString();

        document.getElementById("temperature").innerText =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").innerText =
            data.weather[0].description;

        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        document.getElementById("humidity").innerText =
            `${data.main.humidity}%`;

        document.getElementById("wind").innerText =
            `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

        document.getElementById("feels").innerText =
            `${Math.round(data.main.feels_like)}°C`;

        weatherCard.style.display = "block";

 } catch (err) {

    console.log(err);
    error.innerText = err.message;

}
}

document.getElementById("cityInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});
