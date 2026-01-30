import axios from 'axios';
import WeatherCache from '../models/WeatherCache';
import { WeatherScorer, ComfortScoreResult, WeatherData } from './weatherScore';

const BASE_URL = 'http://api.weatherapi.com/v1/forecast.json'; // Using Forecast API for rich data

interface ServiceResponse {
    weather: WeatherData;
    analysis: ComfortScoreResult;
    source: 'cache' | 'api';
    cachedAt?: Date;
}

export const getWeatherForLocation = async (lat: number, lon: number): Promise<ServiceResponse> => {
    // 0. Get API Key
    const API_KEY = process.env.WEATHER_API_KEY;

    // 1. Generate Cache Key
    const cacheKey = `WEATHER_V2_${lat}_${lon}`;

    // 2. Check Database Cache
    const cached = await WeatherCache.findOne({ key: cacheKey });

    if (cached) {
        // Return cached data
        return {
            ...(cached.data as any),
            source: 'cache',
            cachedAt: cached.createdAt
        };
    }

    // 3. Fetch from External API
    if (!API_KEY || API_KEY === 'placeholder') {
        // Fallback Mock Data if no API key is set
        return getMockData();
    }

    try {
        const response = await axios.get(`${BASE_URL}?key=${API_KEY}&q=${lat},${lon}&days=3&aqi=yes&alerts=yes`);
        const apiData = response.data;
        const current = apiData.current;
        const forecast = apiData.forecast.forecastday;

        // 4. Normalize Data
        const todayForecast = forecast[0];

        const weatherData: WeatherData = {
            // Current
            temp: current.temp_c,
            feelsLike: current.feelslike_c,
            humidity: current.humidity,
            windSpeed: current.wind_kph,
            windDir: current.wind_dir,
            conditions: current.condition.text,
            icon: current.condition.icon,
            uv: current.uv,
            visibility: current.vis_km,
            pressure: current.pressure_mb,

            // AQI
            aqi: {
                score: current.air_quality['us-epa-index'] || 1,
                pm2_5: current.air_quality.pm2_5,
                pm10: current.air_quality.pm10,
                'us-epa-index': current.air_quality['us-epa-index'],
                'gb-defra-index': current.air_quality['gb-defra-index']
            },

            // Alerts
            alerts: apiData.alerts?.alert?.map((a: any) => ({
                headline: a.headline,
                severity: a.severity,
                areas: a.areas,
                desc: a.desc
            })) || [],

            // Forecast
            forecast: forecast.map((day: any) => ({
                date: day.date,
                maxTemp: day.day.maxtemp_c,
                minTemp: day.day.mintemp_c,
                condition: day.day.condition.text,
                icon: day.day.condition.icon,
                rainChance: day.day.daily_chance_of_rain
            })),

            // Hourly (from today's forecast)
            hourly: todayForecast?.hour?.map((h: any) => ({
                time_epoch: h.time_epoch,
                time: h.time,
                temp_c: h.temp_c,
                condition: {
                    text: h.condition.text,
                    icon: h.condition.icon
                },
                wind_kph: h.wind_kph,
                wind_degree: h.wind_degree,
                wind_dir: h.wind_dir,
                pressure_mb: h.pressure_mb,
                precip_mm: h.precip_mm,
                humidity: h.humidity,
                cloud: h.cloud,
                feelslike_c: h.feelslike_c,
                will_it_rain: h.will_it_rain,
                chance_of_rain: h.chance_of_rain,
                will_it_snow: h.will_it_snow,
                chance_of_snow: h.chance_of_snow,
                vis_km: h.vis_km,
                uv: h.uv
            })) || [],

            // Astro
            astro: {
                sunrise: todayForecast?.astro?.sunrise || 'N/A',
                sunset: todayForecast?.astro?.sunset || 'N/A',
                moonrise: todayForecast?.astro?.moonrise || 'N/A',
                moonset: todayForecast?.astro?.moonset || 'N/A',
                moon_phase: todayForecast?.astro?.moon_phase || 'N/A',
                moon_illumination: todayForecast?.astro?.moon_illumination || '0'
            }
        };

        // 5. Calculate Score
        const analysis = WeatherScorer.calculate(weatherData);

        const result = {
            weather: weatherData,
            analysis
        };

        // 6. Save to Cache
        await WeatherCache.create({
            key: cacheKey,
            data: result
        });

        return {
            ...result,
            source: 'api'
        };

    } catch (error) {
        console.error('Weather API Error:', error);
        throw error; // Throw error to ensure we don't silently fail to mock data
    }
};

const getMockData = (): ServiceResponse => {
    const weather: WeatherData = {
        temp: 22,
        feelsLike: 24,
        humidity: 50,
        windSpeed: 12,
        windDir: 'NW',
        conditions: 'Partly Cloud (Mock)',
        icon: '//cdn.weatherapi.com/weather/64x64/day/116.png',
        uv: 5,
        visibility: 10,
        pressure: 1012,
        aqi: { score: 2, pm2_5: 10, pm10: 15 },
        alerts: [],
        forecast: [
            { date: '2024-01-01', maxTemp: 25, minTemp: 18, condition: 'Sunny', icon: '', rainChance: 0 },
            { date: '2024-01-02', maxTemp: 24, minTemp: 19, condition: 'Cloudy', icon: '', rainChance: 20 },
            { date: '2024-01-03', maxTemp: 22, minTemp: 17, condition: 'Rain', icon: '', rainChance: 80 }
        ],
        hourly: Array.from({ length: 24 }).map((_, i) => ({
            time_epoch: 1704067200 + i * 3600,
            time: `2024-01-01 ${i.toString().padStart(2, '0')}:00`,
            temp_c: 20 + Math.sin(i / 24 * Math.PI) * 10,
            condition: { text: 'Sunny', icon: '//cdn.weatherapi.com/weather/64x64/day/113.png' },
            wind_kph: 10,
            wind_degree: 0,
            wind_dir: 'N',
            pressure_mb: 1013,
            precip_mm: 0,
            humidity: 50,
            cloud: 0,
            feelslike_c: 20,
            will_it_rain: 0,
            chance_of_rain: 0,
            will_it_snow: 0,
            chance_of_snow: 0,
            vis_km: 10,
            uv: 5
        })),
        astro: {
            sunrise: '06:00 AM',
            sunset: '06:00 PM',
            moonrise: '07:00 PM',
            moonset: '07:00 AM',
            moon_phase: 'Full Moon',
            moon_illumination: '100'
        }
    };
    return {
        weather,
        analysis: WeatherScorer.calculate(weather),
        source: 'api'
    };
};
