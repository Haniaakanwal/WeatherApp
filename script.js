const cityInput = document.querySelector(".search-box input");
const button = document.querySelector(".search-box button");

const cityName = document.querySelector(".city h1");
const temp = document.querySelector(".temp h1");
const minTemp = document.querySelector(".min h2");
const maxTemp = document.querySelector(".max h2");
const humidity = document.querySelector(".hum h3");
const wind = document.querySelector(".wind h3");
const description = document.querySelector(".right p");
const weatherIcon = document.querySelector(".right img");
const errorMsg = document.querySelector("main p");

button.addEventListener("click", () => {
  checkWeather(cityInput.value.trim());
});


async function checkWeather(city) {
  try {
    if (!city) throw new Error("Please enter a city name");


    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results) throw new Error("City not found");

    const { latitude, longitude, name } = geoData.results[0];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
    );

    const data = await weatherRes.json();

    const currentHour = new Date().getHours();
    const humidityValue = data.hourly.relativehumidity_2m[currentHour];

    cityName.innerHTML = name;
    temp.innerHTML = `${Math.round(data.current_weather.temperature)}<span>°C</span>`;
    minTemp.innerHTML = `${Math.round(data.daily.temperature_2m_min[0])}<span>°C</span>`;
    maxTemp.innerHTML = `${Math.round(data.daily.temperature_2m_max[0])}<span>°C</span>`;
    humidity.innerHTML = `${humidityValue}<span>%</span>`;
    wind.innerHTML = `${Math.round(data.current_weather.windspeed)}<span> km/h</span>`;

    const code = data.current_weather.weathercode;

    const icons = {
      0: "./icons/sunny.png",
      1: "./icons/cloudy.png",
      2: "./icons/cloudy.png",
      3: "./icons/cloudy.png",
      45: "./icons/fog.png",
      48: "./icons/fog.png",
      61: "./icons/rainy-day.png",
      71: "./icons/snowy.png",
      80: "./icons/rainy-day.png",
      95: "./icons/thunder.png"
    };

    const weatherText = {
      0: "Clear Sky",
      1: "Mostly Clear",
      2: "Partly Cloudy",
      3: "Overcast Clouds",
      45: "Foggy",
      48: "Foggy",
      61: "Rainy",
      71: "Snowfall",
      80: "Rain Showers",
      95: "Thunderstorm"
    };

    weatherIcon.src = icons[code] ;
    description.innerHTML = weatherText[code];

    errorMsg.innerHTML = "";
    document.querySelector(".weather").style.display = "block";

  } catch (error) {
    errorMsg.innerHTML = error.message;
  }
}
