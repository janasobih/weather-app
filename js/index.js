const apiKey = "c4b16e0ccc86e05f12e2feaefc9c3f5e";

const govContainer = document.getElementById("governorates");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const cityName = document.getElementById("cityName");
const weatherCards = document.getElementById("weatherCards");
const daysCard = document.getElementById("days");
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

// Loading div
const loadingDiv = document.createElement("div");
loadingDiv.id = "loading";
loadingDiv.style.cssText = `
  position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
  background: rgba(0,0,0,0.7); color: white; padding: 1rem 2rem;
  border-radius: 10px; display: none; z-index: 2000;
`;
loadingDiv.innerText = "Loading...";
document.body.appendChild(loadingDiv);

const egyptGovernorates = [
  "Cairo",
  "Giza",
  "Alexandria",
  "Dakahlia",
  "Red Sea",
  "Beheira",
  "Fayoum",
  "Gharbia",
  "Ismailia",
  "Menofia",
  "Minya",
  "Qalyubia",
  "New Valley",
  "Suez",
  "Aswan",
  "Assiut",
  "Beni Suef",
  "Port Said",
  "Damietta",
  "Sharkia",
  "South Sinai",
  "Kafr El Sheikh",
  "Matrouh",
  "Luxor",
  "Qena",
  "North Sinai",
  "Sohag",
];

govContainer.innerHTML = egyptGovernorates
  .map(
    (Governorate) =>
      `<button onclick="getWeather('${Governorate}')">${Governorate}</button>`,
  )
  .join("");

function updateWeather({ temp, description: desc, city }) {
  temperature.innerText = `${Math.round(temp)} °C`;
  description.innerText = desc.charAt(0).toUpperCase() + desc.slice(1);
  cityName.innerText = `${city}, EG`;
}

async function getWeather(city) {
  try {
    loadingDiv.style.display = "block";
    const fullCity = `${city},EG`;

    const currentRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${fullCity}&units=metric&appid=${apiKey}`,
    );
    const currentData = await currentRes.json();

    if (currentData.cod !== 200) {
      alert("City not found!");
      return;
    }

    updateWeather({
      temp: currentData.main.temp,
      description: currentData.weather[0].description,
      city: currentData.name,
    });

    const forecastRes = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${fullCity}&units=metric&appid=${apiKey}`,
    );
    const forecastData = await forecastRes.json();

    if (forecastData.cod !== "200") return;

    const dailyData = forecastData.list.filter((item) =>
      item.dt_txt.includes("12:00:00"),
    );

    const weatherCards = document.getElementById("weatherCards");

    weatherCards.innerHTML = `
  <div class="card1">
    <div>Humidity</div>
    <div>${currentData.main.humidity}%</div>
  </div>
  <div class="card1">
    <div>Wind</div>
    <div>${currentData.wind.speed} km/h</div>
  </div>
  <div class="card1">
    <div>Pressure</div>
    <div>${currentData.main.pressure} hPa</div>
  </div>
  <div class="card1">
    <div>Feels Like</div>
    <div>${Math.round(currentData.main.feels_like)}°C</div>
  </div>
`;

    daysCard.innerHTML = dailyData
      .slice(0, 5)
      .map((day) => {
        const date = new Date(day.dt_txt);
        const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
        const icon = day.weather[0].icon;

        return `
          <div class="card1">
            <div>${dayName}</div>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" />
            <div>${Math.round(day.main.temp)}°C</div>
          </div>
        `;
      })
      .join("");
  } catch (error) {
    console.error(error);
    alert("Error fetching weather data!");
  } finally {
    loadingDiv.style.display = "none";
  }
}

getWeather("Cairo");

menuBtn.addEventListener("click", function (e) {
  e.preventDefault();
  sidebar.classList.add("active");
  overlay.classList.add("active");
});

overlay.addEventListener("click", function () {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});
