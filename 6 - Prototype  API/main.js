const searchBtn = document.querySelector(".search button");
const input = document.querySelector(".search input");

// Dark Mode Button
const toggleBtn = document.createElement('button');
toggleBtn.textContent = "🌙 Dark Mode";
toggleBtn.style.cssText = "position:absolute; top:10px; right:10px; padding:5px 10px; border-radius:8px; border:none; cursor:pointer; background:#0094ff; color:white;";
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Auto-complete simple
const cities = ["Casablanca", "Rabat", "Marrakech", "Fes", "Agadir", "Tangier", "Essaouira"];
input.addEventListener("input", () => {
    const val = input.value.toLowerCase();
    const suggestion = cities.find(c => c.toLowerCase().startsWith(val));
    if(suggestion) input.value = suggestion;
});

searchBtn.addEventListener("click", () => {
  const city = input.value.trim();
  if(city === "") return;
  getWeather(city);
});

input.addEventListener("keydown", (e) => {
  if(e.key === "Enter") searchBtn.click();
});

function getWeather(city) {
  const apiKey = "98740f4ebc0d63bc0f8ba70090e5a091";

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if(data.cod === "404"){
        alert("Makaynaxi had l'ville…");
        return;
      }

      const img = document.querySelector(".wetherbox img");
      const temp = document.querySelector(".wetherbox .temp");
      const description = document.querySelector(".wetherbox .description");
      const humi = document.querySelector(".details .humi span");
      const wind = document.querySelector(".details .wind span");
      const body = document.querySelector(".bg");

      switch(data.weather[0].main){
        case "Clear":
          img.src = "assist/clear.png";
          body.style.backgroundImage = "url('assist/clear.jpg')";
          break;
        case "Rain":
          img.src = "assist/rain.png";
          body.style.backgroundImage = "url('assist/rain.gif')";
          break;
        case "Snow":
          img.src = "assist/snow.png";
          body.style.backgroundImage = "url('assist/snow.gif')";
          break;
        case "Clouds":
          img.src = "assist/cloud.png";
          body.style.backgroundImage = "url('assist/cloud.gif')";
          break;
        case "Mist":
        case "Haze":
          img.src = "assist/mist.png";
          body.style.backgroundImage = "url('assist/mist.gif')";
          break;
        default:
          img.src = "assist/cloud.png";
          body.style.backgroundImage = "url('assist/cloud.gif')";
      }

      temp.innerHTML = `${data.main.temp}<span>°C</span>`;
      description.innerHTML = data.weather[0].description;
      humi.innerHTML = `${data.main.humidity}%`;
      wind.innerHTML = `${data.wind.speed} km/h`;

      input.value = "";
    })
    .catch(() => alert("Error: ma9dernach njiw data."));
}
