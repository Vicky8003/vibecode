
import React, { useState } from 'react';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [cities, setCities] = useState([]); // [{ name, loading, error, forecast: [] }]

  const fetchWeather = async (cityName) => {
    // Add city with loading state
    setCities(prev => [...prev, { name: cityName, loading: true, error: '', forecast: [] }]);
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}`);
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        setCities(prev => prev.map(c => c.name === cityName ? { ...c, loading: false, error: 'City not found.' } : c));
        return;
      }
      const { latitude, longitude } = geoData.results[0];
      const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&timezone=auto`);
      const weatherData = await weatherRes.json();
      if (!weatherData.daily) {
        setCities(prev => prev.map(c => c.name === cityName ? { ...c, loading: false, error: 'Weather data not available.' } : c));
        return;
      }
      const days = weatherData.daily.time.map((date, i) => ({
        date,
        tempMax: weatherData.daily.temperature_2m_max[i],
        tempMin: weatherData.daily.temperature_2m_min[i],
        precipitation: weatherData.daily.precipitation_sum[i],
        weatherCode: weatherData.daily.weathercode[i],
      }));
      setCities(prev => prev.map(c => c.name === cityName ? { ...c, loading: false, error: '', forecast: days } : c));
    } catch (err) {
      setCities(prev => prev.map(c => c.name === cityName ? { ...c, loading: false, error: 'Failed to fetch weather.' } : c));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cityName = city.trim();
    if (!cityName) return;
    if (cities.some(c => c.name.toLowerCase() === cityName.toLowerCase())) {
      setCity('');
      return;
    }
    fetchWeather(cityName);
    setCity('');
  };

  const handleRemove = (name) => {
    setCities(prev => prev.filter(c => c.name !== name));
  };

  return (
    <div className="App" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)', padding: 0 }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 16px 0 16px' }}>
        <h1 style={{ fontWeight: 700, fontSize: 32, color: '#222', marginBottom: 24, textAlign: 'center', letterSpacing: 1 }}>Weather Today</h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 12, marginBottom: 28, justifyContent: 'center' }}>
          <input
            type="text"
            value={city}
            onChange={e => setCity(e.target.value)}
            placeholder="Enter city name"
            style={{
              flex: 1,
              padding: '14px 16px',
              fontSize: '17px',
              borderRadius: 16,
              border: '1px solid #d1d5db',
              background: '#f7f8fa',
              boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
              outline: 'none',
              transition: 'border 0.2s',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '14px 24px',
              fontSize: '17px',
              borderRadius: 16,
              border: 'none',
              background: 'linear-gradient(90deg, #6dd5ed 0%, #2193b0 100%)',
              color: '#fff',
              fontWeight: 600,
              boxShadow: '0 2px 8px rgba(33,147,176,0.10)',
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
          >
            Add City
          </button>
        </form>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, justifyContent: 'center', marginTop: 10 }}>
          {cities.map(cityObj => (
            <div
              key={cityObj.name}
              className="weather-card"
              style={{
                borderRadius: 24,
                boxShadow: '0 4px 16px rgba(33,147,176,0.10)',
                background: 'linear-gradient(135deg, #f7f8fa 0%, #e0eafc 100%)',
                padding: 24,
                minWidth: 320,
                maxWidth: 340,
                marginBottom: 8,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                border: '1px solid #e3e7ee',
                position: 'relative',
              }}
            >
              <button
                onClick={() => handleRemove(cityObj.name)}
                style={{ position: 'absolute', top: 12, right: 16, background: 'none', border: 'none', fontSize: 18, color: '#888', cursor: 'pointer' }}
                title="Remove city"
              >✕</button>
              <h2 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 12px 0', color: '#2193b0', textAlign: 'center' }}>{cityObj.name}</h2>
              {cityObj.loading && <p style={{ textAlign: 'center', color: '#2193b0', fontWeight: 500 }}>Loading...</p>}
              {cityObj.error && <p style={{ color: '#e57373', textAlign: 'center', fontWeight: 500 }}>{cityObj.error}</p>}
              {cityObj.forecast.length > 0 && (
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 8, fontSize: 15 }}>
                  <thead>
                    <tr style={{ background: '#e0eafc' }}>
                      <th style={{ padding: '8px 4px', borderRadius: 8 }}>Date</th>
                      <th style={{ padding: '8px 4px', borderRadius: 8 }}>Max (°C)</th>
                      <th style={{ padding: '8px 4px', borderRadius: 8 }}>Min (°C)</th>
                      <th style={{ padding: '8px 4px', borderRadius: 8 }}>Precip (mm)</th>
                      <th style={{ padding: '8px 4px', borderRadius: 8 }}>Code</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cityObj.forecast.map(day => (
                      <tr key={day.date} style={{ background: '#f7f8fa', borderBottom: '1px solid #e3e7ee' }}>
                        <td style={{ padding: '8px 4px', textAlign: 'center' }}>{new Date(day.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</td>
                        <td style={{ padding: '8px 4px', textAlign: 'center' }}>{day.tempMax}</td>
                        <td style={{ padding: '8px 4px', textAlign: 'center' }}>{day.tempMin}</td>
                        <td style={{ padding: '8px 4px', textAlign: 'center' }}>{day.precipitation}</td>
                        <td style={{ padding: '8px 4px', textAlign: 'center' }}>{day.weatherCode}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
