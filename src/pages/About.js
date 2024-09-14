// src/components/About.js

import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="text-lg mb-4">
          Welcome to the Weather App! We are dedicated to providing you with the most accurate and up-to-date weather information. Our team is passionate about helping you plan your day better with reliable weather forecasts.
        </p>
        <p className="text-lg mb-4">
          Our app offers a user-friendly interface and real-time weather data. Whether you’re checking the weather for your daily commute or planning a weekend getaway, we’ve got you covered. We aim to make weather information accessible and easy to understand.
        </p>
        <p className="text-lg mb-4">
          If you have any feedback or suggestions, feel free to reach out to us. We’re constantly working to improve our app and provide you with the best weather experience possible. Thank you for choosing Weather App!
        </p>
        <p className="text-lg">
          - The Weather App Team
        </p>
      </div>
    </div>
  );
}

export default About;
