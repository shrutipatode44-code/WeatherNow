//6ad1f5f9923716f1ac0b26a695b1e846

const API_KEY = "6ad1f5f9923716f1ac0b26a695b1e846";
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const cityName = document.getElementById("cityName");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");
const weatherIcon = document.getElementById("weatherIcon");
const forecastContainer = document.getElementById("forecastContainer");

async function getWeather(city) {
    try {
        temperature.textContent = "Loading...";
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }
        const data = await response.json();
        temperature.textContent =
            Math.round(data.main.temp) + "°C";

        condition.textContent = data.weather[0].description;

        cityName.textContent =
            data.name + ", " + data.sys.country;

        humidity.textContent =
            data.main.humidity + "%";

        windSpeed.textContent =
            data.wind.speed + " m/s";

        feelsLike.textContent =
            Math.round(data.main.feels_like) + "°C";

        const icon = data.weather[0].icon;

        weatherIcon.innerHTML = `
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png"
                alt="Weather icon">
        `;

        await getForecast(city);

    } catch (error) {
        alert(error.message);
        temperature.textContent = "--°C";
        forecastContainer.innerHTML =
            "<p>Forecast not available.</p>";

        console.error(error);
    }
}

async function getForecast(city) {
    try {
        forecastContainer.innerHTML = "<p>Loading forecast...</p>";
        const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Forecast not available");
        }

        const data = await response.json();
        const dailyData = {};
        data.list.forEach(item => {
            const date = item.dt_txt.split(" ")[0];

            if (!dailyData[date]) {
                dailyData[date] = [];
            }
            dailyData[date].push(item);
        });

        forecastContainer.innerHTML = "";
        Object.values(dailyData).slice(0, 5).forEach(day => {
            const temps = day.map(item => item.main.temp);
            const maxTemp = Math.round(Math.max(...temps));
            const minTemp = Math.round(Math.min(...temps));
            const midday = day.find(item =>
                item.dt_txt.includes("12:00:00")
            ) || day[0];

            const date = new Date(midday.dt * 1000);
            const dayName = date.toLocaleDateString("en-US", {
                weekday: "short"
            });

            const icon = midday.weather[0].icon;
            const description = midday.weather[0].description;

            forecastContainer.innerHTML += `
                <div class="forecast-item">
                    <p>${dayName}</p>

                    <img
                        src="https://openweathermap.org/img/wn/${icon}@2x.png"
                        alt="${description}"
                    >

                    <h3>${maxTemp}°C / ${minTemp}°C</h3>

                    <p class="forecast-condition">
                        ${description}
                    </p>
                </div>
            `;
        });

    } catch (error) {
        forecastContainer.innerHTML =
            "<p>Unable to load forecast.</p>";
        console.error(error);
    }
}

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    getWeather(city);
});
getWeather("Pune");

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("night-mode");

    if (document.body.classList.contains("night-mode")) {
        themeToggle.textContent = "☀️ Day Mode";
    } else {
        themeToggle.textContent = "🌙 Night Mode";
    }

});
