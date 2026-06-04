function getWeather() {
  let city = document.getElementById("city").value;

  let apiKey = "443cf093f246a58d4926f16a8d23bd7e"; // ikkada paste cheyyi
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      document.getElementById("result").innerHTML =
        `<h3>${data.name}</h3>
         <p>Temp: ${data.main.temp} °C</p>
         <p>Weather: ${data.weather[0].description}</p>`;
    })
    .catch(() => {
      document.getElementById("result").innerHTML = "Error occurred!";
    });
}