const apikey = "c5c6a31dc657ed749ce7ab5a3a57f5de";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weathericon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else if (!response.ok) {
        console.error("Failed to fetch data");
        return;
    } else {
        const data = await response.json();
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "Km/h";

        // Debugging: log the weather condition to ensure it matches
        console.log('Weather condition:', data.weather[0].main);

        if (data.weather[0].main == "Clouds") {
            weathericon.src = "clouds.png";
        } else if (data.weather[0].main == "Clear") {
            weathericon.src = "clear1.png";
        } else if (data.weather[0].main == "Rain") {
            weathericon.src = "rain1.png";
        } else if (data.weather[0].main == "Drizzle") {
            weathericon.src = "drizzle.png";
        } else if (data.weather[0].main == "Mist") {
            weathericon.src = "mist1.png";
        } 

        document.querySelector(".error").style.display = "none";
        document.querySelector(".weather").style.display = "block";
    }
}

searchbtn.addEventListener("click", () => {
    checkWeather(searchbox.value.trim());
});
