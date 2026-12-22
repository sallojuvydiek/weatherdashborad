
const form = document.getElementById("searchForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    document.getElementById("cityName").textContent = city;
    document.getElementById("mapCity").textContent = city;

    document.getElementById("cityInput").value = "";
});
