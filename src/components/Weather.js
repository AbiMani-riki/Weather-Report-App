
import React, { useState } from "react";
import axios from "axios";

function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

    const getWeather = async () => {
        if (!city.trim()) {
            setError("Please enter a city name");
            return;
        }

        setLoading(true);
        setError("");
        setWeather(null);

        try {
            const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&units=metric&appid=${API_KEY}`;

            const response = await axios.get(API_URL);

            setWeather(response.data);
        } catch (err) {
            if (err.response?.status === 404) {
                setError("City not found!");
            } else if (err.response?.status === 401) {
                setError("Invalid API key!");
            } else {
                setError("Something went wrong!");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="weather-container">
            <h1>Weather Report</h1>
            <p>Check the weather in your city</p>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Enter city name"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <button onClick={getWeather}>Search</button>
            </div>

            {loading && <p>Loading...</p>}

            {error && <p className="error">{error}</p>}

            {weather && (
                <section className="weather-card">
                    <h2>{weather.name}, {weather.sys.country}</h2>

                    <img
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                        alt="Weather"
                    />

                    <h1>{Math.round(weather.main.temp)}°C</h1>

                    <h3>{weather.weather[0].description}</h3>

                    <p>Humidity: {weather.main.humidity}%</p>

                    <p>Wind Speed: {weather.wind.speed} m/s</p>

                    <p>Feels Like: {Math.round(weather.main.feels_like)}°C</p>
                </section>
            )}
        </main>
    );
}

export default Weather;