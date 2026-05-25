import React, { useState } from "react";
import axios from "axios";

function App() {
  const [city, setCity] = useState("");
 const [weather, setWeather] = useState({
  name: "London",
  main: { temp: 22, humidity: 60 },
  weather: [{ description: "clear sky" }],
  wind: { speed: 8 },
});

 const API_KEY = "d689406817eacb00f5d4e1f88ebf2149";

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      setWeather(res.data);
    } catch (error) {
  console.log(error);
  alert(" API KEY NOT ACTIVATE");
}
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "skyblue",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          textAlign: "center",
        }}
      >
        <h1>Weather App 🌦️</h1>

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Search</button>

        {weather && (
          <div>
            <h2>{weather.name}</h2>
            <p>{weather.main.temp}°C</p>
            <p>{weather.weather[0].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;