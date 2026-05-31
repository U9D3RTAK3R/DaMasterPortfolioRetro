import { useState, useEffect } from 'react';

interface WeatherData {
  temperature: number;
  weatherCode: number;
  loading: boolean;
  error: boolean;
}

function getWeatherEmoji(code: number): string {
  if (code === 0) return '\u2600\uFE0F';
  if (code <= 3) return '\u26C5';
  if (code <= 48) return '\u2601\uFE0F';
  if (code <= 57) return '\uD83C\uDF27\uFE0F';
  if (code <= 67) return '\uD83C\uDF26\uFE0F';
  if (code <= 77) return '\u2744\uFE0F';
  if (code <= 82) return '\uD83C\uDF28\uFE0F';
  return '\uD83C\uDF2A\uFE0F';
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData>({
    temperature: 0, weatherCode: 0, loading: true, error: false,
  });

  useEffect(() => {
    let cancelled = false;
    fetch('https://api.open-meteo.com/v1/forecast?latitude=22.57&longitude=88.36&current_weather=true')
      .then(r => {
        if (!r.ok) throw new Error('API error');
        return r.json();
      })
      .then(data => {
        if (!cancelled && data.current_weather) {
          setWeather({
            temperature: Math.round(data.current_weather.temperature),
            weatherCode: data.current_weather.weathercode,
            loading: false,
            error: false,
          });
        }
      })
      .catch(() => {
        if (!cancelled) setWeather(prev => ({ ...prev, loading: false, error: true }));
      });
    return () => { cancelled = true; };
  }, []);

  if (weather.loading) return <span style={{ fontSize: 11, opacity: 0.5 }}>Loading...</span>;
  if (weather.error) return <span style={{ fontSize: 11, opacity: 0.5 }}>\u2601\uFE0F \u2014</span>;

  return (
    <span style={{ fontSize: 12, opacity: 0.7, display: 'flex', alignItems: 'center', gap: 4 }}>
      {getWeatherEmoji(weather.weatherCode)} {weather.temperature}°C
    </span>
  );
}
