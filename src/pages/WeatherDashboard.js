import React, { useState } from 'react';

const WeatherDashboard = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [forecastData, setForecastData] = useState(null);
    const [error, setError] = useState('');

    const apiKey = '46cee6c6c0fef84a9de42e3b2db1612a';

    const handleFormSubmit = (event) => {
        event.preventDefault();
        fetchWeatherData(city);
    };

    const fetchWeatherData = (city) => {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                if (data.cod === 200) {
                    setWeatherData(data);
                    setError('');
                    fetchForecastData(data.coord.lat, data.coord.lon);
                } else {
                    setError('City not found. Please try again.');
                    setWeatherData(null);
                    setForecastData(null);
                }
            })
            .catch(() => {
                setError('Unable to fetch weather data. Please try again later.');
                setWeatherData(null);
                setForecastData(null);
            });
    };

    const fetchWeatherDataByLocation = (lat, lon) => {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                if (data.cod === 200) {
                    setWeatherData(data);
                    setError('');
                    fetchForecastData(lat, lon);
                } else {
                    setError('Unable to fetch weather data. Please try again later.');
                    setWeatherData(null);
                    setForecastData(null);
                }
            })
            .catch(() => {
                setError('Unable to fetch weather data. Please try again later.');
                setWeatherData(null);
                setForecastData(null);
            });
    };

    const fetchForecastData = (lat, lon) => {
        const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                if (data.cod === '200') {
                    const forecast = data.list.filter((item, index) => index % 8 === 0).slice(0, 4);
                    setForecastData(forecast);
                } else {
                    setError('Unable to fetch forecast data. Please try again later.');
                    setForecastData(null);
                }
            })
            .catch(() => {
                setError('Unable to fetch forecast data. Please try again later.');
                setForecastData(null);
            });
    };

    const handleCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    const { latitude, longitude } = position.coords;
                    fetchWeatherDataByLocation(latitude, longitude);
                },
                () => {
                    setError('Unable to retrieve your location.');
                }
            );
        } else {
            setError('Geolocation is not supported by this browser.');
        }
    };

    return (
        <main className="flex flex-col items-center p-4 bg-gray-100 min-h-screen">
            <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-3xl font-semibold text-blue-700 mb-6 text-center">Weather Dashboard</h1>
                <div className="flex flex-col items-center mb-6">
                    <form onSubmit={handleFormSubmit} className="flex flex-col items-center w-full">
                        <label htmlFor="city-input" className="text-lg font-medium mb-2">Enter a City Name</label>
                        <input
                            id="city-input"
                            type="text"
                            className="w-full md:w-3/4 lg:w-1/2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700"
                            placeholder="E.g., New York, London, Tokyo"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />
                        <button type="submit" className="mt-4 px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-600">Search</button>
                    </form>
                    <button onClick={handleCurrentLocation} className="mt-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500">Use Current Location</button>
                </div>
                {error && <p className="text-red-500 text-center mb-4">{error}</p>}
                {weatherData && (
                    <div className="bg-blue-50 p-4 rounded-lg mb-6 flex items-center justify-between">
                        <div className="text-gray-700">
                            <h2 className="text-2xl font-semibold text-blue-700">{weatherData.name} ({new Date().toLocaleDateString()})</h2>
                            <p>Temperature: {weatherData.main.temp}°C</p>
                            <p>Weather: {weatherData.weather[0].description}</p>
                            <p>Humidity: {weatherData.main.humidity}%</p>
                            <p>Wind Speed: {weatherData.wind.speed} m/s</p>
                        </div>
                        <img
                            src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`}
                            alt={weatherData.weather[0].description}
                            className="w-16"
                        />
                    </div>
                )}
                {forecastData && (
                    <div>
                        <h3 className="text-xl font-semibold text-blue-700 text-center mb-4">5-Day Forecast</h3>
                        <div className="flex justify-between">
                            {forecastData.map((item, index) => (
                                <div key={index} className="bg-gray-700 p-4 rounded-lg text-white w-1/4 text-center">
                                    <h4 className="text-lg font-semibold mb-2">{new Date(item.dt_txt).toLocaleDateString()}</h4>
                                    <img
                                        src={`http://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                                        alt={item.weather[0].description}
                                        className="w-12 mx-auto mb-2"
                                    />
                                    <p>Temp: {item.main.temp}°C</p>
                                    <p>Weather: {item.weather[0].description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
};

export default WeatherDashboard;








