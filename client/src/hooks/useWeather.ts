import { useState, useEffect } from 'react';
import api from '@/lib/api';

export interface DailyForecast {
    date: string;
    maxTemp: number;
    minTemp: number;
    condition: string;
    icon: string;
    rainChance: number;
}

export interface WeatherData {
    // Current
    temp: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    windDir: string;
    conditions: string;
    icon: string;
    uv: number;
    visibility: number;
    pressure: number;

    // Air Quality
    aqi: {
        score: number;
        pm2_5: number;
        pm10: number;
        'us-epa-index'?: number;
        'gb-defra-index'?: number;
    };

    // Alerts
    alerts: {
        headline: string;
        severity: string;
        areas: string;
        desc: string;
    }[];

    // Forecast
    forecast: DailyForecast[];
    hourly: HourlyForecast[];
    astro: AstroData;
}

export interface HourlyForecast {
    time_epoch: number;
    time: string;
    temp_c: number;
    condition: {
        text: string;
        icon: string;
    };
    wind_kph: number;
    wind_degree: number;
    wind_dir: string;
    pressure_mb: number;
    precip_mm: number;
    humidity: number;
    cloud: number;
    feelslike_c: number;
    will_it_rain: number;
    chance_of_rain: number;
    will_it_snow: number;
    chance_of_snow: number;
    vis_km: number;
    uv: number;
}

export interface AstroData {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: string;
}

export interface ComfortAnalysis {
    score: number;
    label: string;
    breakdown: string[];
}

export interface WeatherResponse {
    weather: WeatherData;
    analysis: ComfortAnalysis;
    source: string;
}

export const useWeather = (lat: number, lon: number) => {
    const [data, setData] = useState<WeatherResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                setLoading(true);
                // Add timestamp to prevent aggressive browser caching if needed, 
                // but we want some caching.
                const { data } = await api.get(`/weather?lat=${lat}&lon=${lon}`);
                setData(data);
            } catch (err) {
                setError('Failed to load weather');
            } finally {
                setLoading(false);
            }
        };

        if (lat && lon) {
            fetchWeather();
        }
    }, [lat, lon]);

    return { data, loading, error };
};
