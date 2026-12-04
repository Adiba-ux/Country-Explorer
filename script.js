
var searchBtn = document.getElementById("searchBtn");
var searchInput = document.getElementById("searchInput");
var countryContainer = document.getElementById("countryContainer");

searchBtn.addEventListener("click", function() {

    var countryName = searchInput.value.trim();

    if (countryName == "") {
        alert("Please enter a country name");
    }
    else {
        getCountry(countryName);
    }

});

function getCountry(name) {
    var apiURL = "https://countries.dev/name/" + encodeURIComponent(name);

if (name.toLowerCase() == "united states" || name.toLowerCase() == "united") {
    apiURL = "https://countries.dev/alpha/US";
}
document.getElementById("weatherContainer").innerHTML = "";
    fetch(apiURL)
    .then(function(response) {

        if (!response.ok) {
            throw new Error("Country not found");
        }

        return response.json();
    })
    .then(function(data) {

    countryContainer.innerHTML = "";

    if (!Array.isArray(data)) {
        data = [data];
    }

    data.forEach(function(country) {
            var card = document.createElement("div");
            card.className = "country-card";

            card.innerHTML = `
            <img src="${country.flags.png}" alt="${country.name} Flag">
                <h3>${country.name}</h3>
                <p><b>Capital:</b> ${country.capital}</p>
                <p><b>Population:</b> ${country.population.toLocaleString()}</p>
                <p><b>Region:</b> ${country.region}</p>
                <p><b>Currency:</b> ${country.currencies[0].name}</p>

                <button onclick="showWeather(${country.latlng[0]}, ${country.latlng[1]})">
                    More Details
                </button>
            `;

            countryContainer.appendChild(card);

        });

    })
    .catch(function(error) {

        countryContainer.innerHTML = "<p>Country not found!</p>";

    });

}


// Show Country Weather
function showWeather(latitude, longitude) {
document.getElementById("weatherContainer").innerHTML = "";
    fetch("https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m")

    .then(function(response) {
        return response.json();
    })

    .then(function(data) {

        var weather = data.current;

        var condition = "Unknown";

        if (weather.weather_code == 0) {
            condition = "Clear Sky";
        }
        else if (weather.weather_code <= 3) {
            condition = "Partly Cloudy";
        }
        else if (weather.weather_code <= 48) {
            condition = "Foggy";
        }
        else if (weather.weather_code <= 67) {
            condition = "Rainy";
        }
        else if (weather.weather_code <= 77) {
            condition = "Snowy";
        }
        else if (weather.weather_code >= 95) {
            condition = "Thunderstorm";
        }
        else {
            condition = "Cloudy / Showers";
        }

        document.getElementById("weatherContainer").innerHTML = `
            <div class="weather-card">
                <h2>Weather Details</h2>

                <p><b>Temperature:</b> ${weather.temperature_2m} °C</p>

                <p><b>Feels Like:</b> ${weather.apparent_temperature} °C</p>

                <p><b>Condition:</b> ${condition}</p>

                <p><b>Humidity:</b> ${weather.relative_humidity_2m}%</p>

                <p><b>Wind Speed:</b> ${weather.wind_speed_10m} km/h</p>
            </div>
        `;

    })

    .catch(function(error) {
        document.getElementById("weatherContainer").innerHTML =
        "<p>Weather data could not be loaded!</p>";
    });

}
