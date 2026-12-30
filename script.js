
const weather = {
    city: "Hyderabad",

    current: {
        temperature: 32,
        condition: "sunny",
        wind: 12,
        humidity: 45
    },

    daily: [
        {day: "Mon", max: 32, min: 24, condition: "sunny"},
        {day: "Tue", max: 30, min: 23, condition: "cloudy"},
        {day: "Wed", max: 28, min: 22, condition: "rain"},
        {day: "Thu", max: 31, min: 23, condition: "sunny"},
        {day: "Fri", max: 29, min: 21, condition: "cloudy"},
        {day: "Sat", max: 33, min: 24, condition: "sunny"},
        {day: "Sun", max: 27, min: 20, condition: "rain"}
    ]
};

let unit = "C";

// Convert Celsius to Fahrenheit
function toFahrenheit(c) {
    return Math.round(c * 9 / 5 + 32);
}

// Format temperature
function showTemp(c) {
    if (unit === "F") {
        return toFahrenheit(c) + "°F";
    }
    return c + "°C";
}

// Get weather emoji
function getWeatherEmoji(condition) {
    if (condition === "sunny") return "☀️";
    if (condition === "cloudy") return "☁️";
    if (condition === "rain") return "🌧️";
    return "🌤️";
}

// Display current weather
function renderCurrent() {
    document.getElementById("cityName").textContent = weather.city;

    document.getElementById("temperature").textContent =
        showTemp(weather.current.temperature);

    document.getElementById("condition").textContent =
        weather.current.condition;

    document.getElementById("icon").textContent =
        getWeatherEmoji(weather.current.condition);

    document.getElementById("wind").textContent =
        weather.current.wind + " km/h";

    document.getElementById("humidity").textContent =
        weather.current.humidity + "%";
}

// Display forecast
function renderForecast() {
    const container = document.getElementById("forecast");

    container.innerHTML = "";

    weather.daily.forEach(function(day) {
        const card = document.createElement("div");

        card.className = "day";

        card.innerHTML = `
            <h3>${day.day}</h3>
            <span>${getWeatherEmoji(day.condition)}</span>
            <p>${showTemp(day.max)}</p>
            <p>${showTemp(day.min)}</p>
        `;

        container.appendChild(card);
    });
}

// Update dashboard
function renderDashboard() {
    renderCurrent();
    renderForecast();

    document.getElementById("toggle").textContent =
        unit === "C" ? "Switch to °F" : "Switch to °C";
}

// Temperature toggle
document.getElementById("toggle").addEventListener("click", function() {
    unit = unit === "C" ? "F" : "C";
    renderDashboard();
});

// City search
document.getElementById("searchForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        document.getElementById("message").textContent =
            "Please enter a city name!";
        return;
    }

    weather.city = city;

    document.getElementById("message").textContent =
        "City updated successfully!";

    document.getElementById("cityInput").value = "";

    renderDashboard();
});

// Initial display
renderDashboard();
