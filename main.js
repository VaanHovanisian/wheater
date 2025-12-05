const API_KEY = "710571a7b40e4599b6a150333241203";
const BASE_URL = "https://api.weatherapi.com/v1/current.json";
const API_URL = `${BASE_URL}?key=${API_KEY}&aqi=no`;

const form = document.forms[0],
  input = form[0],
  main = document.querySelector(".wheater__main"),
  city = document.querySelector(".wheater__location-city"),
  country = document.querySelector(".wheater__location-country"),
  temp = document.querySelector(".wheater__temperature"),
  img = document.querySelector(".wheater__img"),
  dmy = document.querySelector(".wheater__date-month-year-box"),
  time = document.querySelector(".wheater__time"),
  wind = document.querySelector(".wheater__item-value_wind"),
  hum = document.querySelector(".wheater__item-value_hum");

const fetchWheater = async (cityParams = "", lat = "", lon = "") => {
  const query = cityParams
    ? `&q=${cityParams}`
    : lat && lon
    ? `&q=${lat},${lon}`
    : "";

  const data = await (await fetch(API_URL + query)).json();
  return data;
};

window.navigator.geolocation.getCurrentPosition(
  async ({ coords: { latitude, longitude } }) => {
    const wheater = await fetchWheater("", latitude, longitude);
    console.log(wheater);
    render(wheater);
  }
);

const render = (obj) => {
  if (obj.error) return;
  temp.textContent = obj.current.temp_c;
  temp.innerHTML += '<span class="wheater__celsius-icon">° C</span>';
  city.textContent = obj.location.name;
  country.textContent = obj.location.country;
  img.src = obj.current.condition.icon;
  const boom = obj.current.last_updated.split(" ");
  dmy.textContent = boom[0].split("-").join(".");
  time.textContent = boom[1];
  wind.textContent = obj.current.wind_kph + " KM/H";
  hum.textContent = obj.current.humidity + " %";
};

form.addEventListener("submit", async (e) => {
  try {
    e.preventDefault();
    const data = await fetchWheater(input.value);
    render(data);
    if (data.error) {
      alert(data.error.message);
    }
  } catch (error) {
    console.log(error);
  }
});
