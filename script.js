const apiKey = "5458ea93691045cdb0a51317262004"; // your WeatherAPI key here

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            document.getElementById("weatherBox").innerHTML = `<p>${data.error.message || "City not found ❌"}</p>`;
            return;
        }

        document.getElementById("cityName").innerText = data.location.name;
        document.getElementById("temp").innerText = `🌡️ Temp: ${data.current.temp_c} °C`;
        document.getElementById("desc").innerText = `🌥️ ${data.current.condition.text}`;
        document.getElementById("humidity").innerText = `💧 Humidity: ${data.current.humidity}%`;
        document.getElementById("wind").innerText = `💨 Wind: ${data.current.wind_kph} km/h`;

    } catch (error) {
        console.error(error);
        document.getElementById("weatherBox").innerHTML = "<p>Error fetching data ⚠️</p>";
    }
}