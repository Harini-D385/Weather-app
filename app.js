const API_KEY = "e1bf44bf1f63e35ec08199da767cd8f4";  
const form = document.getElementById("weather-form");
const input = document.getElementById("city-input");
const message = document.getElementById("message");
const weatherSection = document.getElementById("weather");
const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const icon = document.getElementById("weather-icon");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = input.value.trim();
  if (!city) {
    showMessage("Please enter a city name.");
    return;
  }
  await fetchWeather(city);
});

async function fetchWeather(city) {
  try {
    showMessage(""); // clear errors
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    showMessage(err.message);
    weatherSection.classList.add("hidden");
  }
}

function displayWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temperature.textContent = `🌡 ${data.main.temp} °C`;
  description.textContent = data.weather[0].description;
  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  icon.alt = data.weather[0].description;
  weatherSection.classList.remove("hidden");
}

function showMessage(msg) {
  message.textContent = msg;
}
