import { useWeather } from "@/hooks/useWeather";
import WeatherView from "./weather/WeatherView";
import { Loader2 } from "lucide-react";

interface ActiveWeatherProps {
    lat: number;
    lon: number;
}

export default function ActiveWeather({ lat, lon }: ActiveWeatherProps) {
    const { data, loading, error } = useWeather(lat, lon);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[500px]">
                <Loader2 className="w-12 h-12 animate-spin text-blue-500 mb-4" />
                <p className="text-slate-400 font-medium animate-pulse">Gathering weather data...</p>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[500px] text-center">
                <p className="text-red-500 font-bold text-lg mb-2">Unable to load weather</p>
                <p className="text-slate-500">Please try again later.</p>
            </div>
        );
    }

    return <WeatherView data={data.weather} />;
}
