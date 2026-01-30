import { z } from "zod";
import { tool } from "@langchain/core/tools";
import axios from "axios";
import { WeatherScorer } from "./weatherScore";


const BASE_URL = 'https://api.weatherapi.com/v1/current.json';

// Tool Definition
export const weatherTool = tool(
    async ({ location }: { location: string }) => {
        const API_KEY = process.env.WEATHER_API_KEY;
        try {
            // 1. Check for Mock Mode
            if (!API_KEY || API_KEY === 'placeholder') {
                const mockConditions = ['Sunny', 'Rainy', 'Cloudy', 'Snowy'];
                const randomCondition = mockConditions[Math.floor(Math.random() * mockConditions.length)];
                const mockTemp = 15 + Math.floor(Math.random() * 15); // 15-30

                const mockData = {
                    temp: mockTemp,
                    humidity: 50,
                    windSpeed: 10,
                    conditions: randomCondition,
                    icon: '//cdn.weatherapi.com/weather/64x64/day/113.png'
                };

                const analysis = WeatherScorer.calculate(mockData);

                return JSON.stringify({
                    location,
                    weather: mockData,
                    comfort_analysis: analysis
                });
            }

            // 2. Real API Call
            // We use 'q' parameter which auto-resolves city names or lat/lon
            const response = await axios.get(`${BASE_URL}?key=${API_KEY}&q=${location}`);
            const apiData = response.data;

            const weatherData = {
                temp: apiData.current.temp_c,
                humidity: apiData.current.humidity,
                windSpeed: apiData.current.wind_kph,
                conditions: apiData.current.condition.text,
                icon: apiData.current.condition.icon
            };

            const analysis = WeatherScorer.calculate(weatherData);

            return JSON.stringify({
                location: apiData.location.name,
                country: apiData.location.country,
                weather: weatherData,
                comfort_analysis: analysis
            });

        } catch (error) {
            return `Error fetching weather for ${location}: ${(error as Error).message}`;
        }
    },
    {
        name: "get_current_weather",
        description: "Fetches real-time weather and a 'Comfort Score' for a specific city or location name.",
        schema: z.object({
            location: z.string().describe("The name of the city or location, e.g. 'Paris', 'London'"),
        }),
    }
);
