// src/components/UserList.js

import React, { useState, useEffect } from 'react';

// Example data for weather results (you'll likely fetch this from an API in a real-world app)
const mockWeatherData = {
  NewYork: { temperature: '22°C', condition: 'Sunny' },
  LosAngeles: { temperature: '25°C', condition: 'Clear' },
  Chicago: { temperature: '18°C', condition: 'Cloudy' },
};

const UserList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [weatherDetails, setWeatherDetails] = useState(null);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleAddFavorite = (city) => {
    if (!favorites.includes(city)) {
      setFavorites([...favorites, city]);
    }
  };

  const handleViewWeather = (city) => {
    setWeatherDetails(mockWeatherData[city]);
  };

  useEffect(() => {
    if (searchQuery && mockWeatherData[searchQuery]) {
      setWeatherDetails(mockWeatherData[searchQuery]);
    }
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6">Weather Location Search & Favorites</h1>
        
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search for a city..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchQuery && mockWeatherData[searchQuery] && (
            <button
              onClick={() => handleAddFavorite(searchQuery)}
              className="mt-3 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Add to Favorites
            </button>
          )}
        </div>
        
        {weatherDetails && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h2 className="text-2xl font-bold mb-2">Weather Details</h2>
            <p className="text-lg">Temperature: {weatherDetails.temperature}</p>
            <p className="text-lg">Condition: {weatherDetails.condition}</p>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold mb-4">Favorite Cities</h2>
          <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-lg">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">City</th>
                <th className="py-2 px-4 border-b">Action</th>
              </tr>
            </thead>
            <tbody>
              {favorites.length > 0 ? (
                favorites.map((city, index) => (
                  <tr key={index}>
                    <td className="py-2 px-4 border-b">{city}</td>
                    <td className="py-2 px-4 border-b">
                      <button
                        onClick={() => handleViewWeather(city)}
                        className="bg-blue-500 text-white py-1 px-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        View Weather
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="py-2 px-4 text-center">No favorite cities added</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserList;


