import React, { useState, useEffect } from 'react';
import { HiCloud, HiSun, HiCloudRain, HiSnow } from 'react-icons/hi';

const WeatherWidget = ({ location, onLocationChange }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location) {
      fetchWeather(location);
    }
  }, [location]);

  const fetchWeather = async (loc) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/travel-assistant/weather/${loc}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setWeather(data.weather);
      }
    } catch (error) {
      console.error('Weather fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (description) => {
    const desc = description.toLowerCase();
    if (desc.includes('rain')) return <HiCloudRain className="w-8 h-8 text-blue-500" />;
    if (desc.includes('snow')) return <HiSnow className="w-8 h-8 text-blue-300" />;
    if (desc.includes('cloud')) return <HiCloud className="w-8 h-8 text-gray-500" />;
    return <HiSun className="w-8 h-8 text-yellow-500" />;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Weather</h3>
        <input
          type="text"
          placeholder="Enter location"
          value={location || ''}
          onChange={(e) => onLocationChange(e.target.value)}
          className="px-3 py-1 border rounded-lg text-sm"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      ) : weather ? (
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            {getWeatherIcon(weather.description)}
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {Math.round(weather.temperature)}°C
          </div>
          <div className="text-gray-600 dark:text-gray-300 capitalize mb-4">
            {weather.description}
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-500">Humidity</div>
              <div className="font-semibold">{weather.humidity}%</div>
            </div>
            <div>
              <div className="text-gray-500">Wind</div>
              <div className="font-semibold">{weather.windSpeed} m/s</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          Enter a location to see weather
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;







