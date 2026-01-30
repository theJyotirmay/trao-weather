import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useWeather } from "@/hooks/useWeather";
import { SavedLocation } from "@/hooks/useLocations";
import {
    Trash2, Star, Wind, Droplets, Thermometer,
    Eye, AlertTriangle, CloudRain, Sun, Moon,
    Navigation, Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

interface WeatherCardProps {
    location: SavedLocation;
    onRemove: (id: string) => void;
    onToggleFavorite: (id: string) => void;
}

export default function WeatherCard({ location, onRemove, onToggleFavorite }: WeatherCardProps) {
    const { data, loading, error } = useWeather(location.lat, location.lon);

    // Helpers
    const getAQIColor = (index: number) => {
        if (index <= 2) return "bg-emerald-100 text-emerald-800 border-emerald-200";
        if (index <= 4) return "bg-yellow-100 text-yellow-800 border-yellow-200";
        if (index <= 6) return "bg-orange-100 text-orange-800 border-orange-200";
        return "bg-red-100 text-red-800 border-red-200 animate-pulse";
    };

    const getAQILabel = (index: number) => {
        if (index <= 2) return "Good";
        if (index <= 4) return "Moderate";
        if (index <= 6) return "Unhealthy";
        return "Hazardous";
    };

    if (loading) {
        return (
            <div className="bg-white rounded-3xl shadow-lg p-6 animate-pulse h-[400px]">
                <div className="h-8 bg-slate-100 rounded w-1/3 mb-4" />
                <div className="h-20 bg-slate-100 rounded w-1/2 mb-8" />
                <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 bg-slate-100 rounded" />
                    <div className="h-24 bg-slate-100 rounded" />
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <Card className="rounded-3xl border-red-100 shadow-sm">
                <CardHeader>
                    <CardTitle>{location.name}</CardTitle>
                    <CardDescription>Unable to load weather data</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="destructive" onClick={() => onRemove(location._id)}>
                        Remove Location
                    </Button>
                </CardContent>
            </Card>
        );
    }

    const { weather, analysis } = data;
    const isDay = weather.icon.includes('day');
    const hasAlerts = weather.alerts.length > 0;
    const isUnsafe = weather.aqi.score > 4 || hasAlerts;

    return (
        <div className={cn(
            "relative overflow-hidden rounded-3xl transition-all duration-500",
            "bg-white shadow-xl hover:shadow-2xl border border-slate-100",
            "group"
        )}>
            {/* BACKGROUND: Optional status tint */}
            {isUnsafe && (
                <div className="absolute inset-0 bg-red-50/30 pointer-events-none" />
            )}

            {/* HEADER */}
            <div className="p-6 relative z-10 flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                        {location.name}
                        {location.isFavorite && <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />}
                    </h2>
                    <p className="text-slate-500 font-medium">{location.country}</p>

                    {/* Time / Date Placeholder (Real apps would calc local time) */}
                    <p className="text-slate-400 text-sm mt-1">
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                    </p>
                </div>

                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                        size="icon"
                        variant="ghost"
                        className="rounded-full hover:bg-slate-100 text-slate-400 hover:text-yellow-400"
                        onClick={() => onToggleFavorite(location._id)}
                    >
                        <Star className="w-5 h-5" />
                    </Button>
                    <Button
                        size="icon"
                        variant="ghost"
                        className="rounded-full hover:bg-red-50 text-slate-400 hover:text-red-500"
                        onClick={() => onRemove(location._id)}
                    >
                        <Trash2 className="w-5 h-5" />
                    </Button>
                </div>
            </div>

            {/* ALERTS */}
            {hasAlerts && (
                <div className="px-6 pb-2">
                    <div className="bg-red-50 border border-red-100 rounded-xl p-3 flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-red-700 font-bold text-sm">Weather Alert</p>
                            <p className="text-red-600 text-xs line-clamp-1">{weather.alerts[0].headline}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* MAIN HERO */}
            <div className="px-6 py-2 flex items-center justify-between">
                <div>
                    <div className="flex items-start">
                        <span className="text-7xl font-bold text-slate-900 tracking-tighter">
                            {Math.round(weather.temp)}°
                        </span>
                    </div>
                    <p className="text-slate-500 font-medium text-lg mt-1 capitalize flex items-center gap-2">
                        {weather.conditions}
                    </p>
                </div>
                <div className="flex flex-col items-center">
                    {/* Weather Icon Frame */}
                    <div className="w-24 h-24 relative drop-shadow-lg">
                        <img
                            src={weather.icon.replace('64x64', '128x128')}
                            alt={weather.conditions}
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>
            </div>

            {/* SAFETY & AQI BANNER */}
            <div className="px-6 py-4">
                <div className={cn(
                    "rounded-2xl p-4 flex items-center justify-between border",
                    getAQIColor(weather.aqi.score)
                )}>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/50 rounded-full backdrop-blur-sm">
                            <Activity className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase opacity-70">Air Quality</p>
                            <p className="font-bold flex items-center gap-2">
                                {getAQILabel(weather.aqi.score)}
                                <span className="text-xs opacity-70 font-normal">({weather.aqi.score}/10)</span>
                            </p>
                        </div>
                    </div>
                    {/* Safety Status */}
                    <div className="text-right">
                        <p className="text-xs font-bold uppercase opacity-70">Comfort</p>
                        <p className="font-bold">{analysis.label}</p>
                    </div>
                </div>
            </div>

            {/* GRID SPECS */}
            <div className="grid grid-cols-2 gap-px bg-slate-100 border-t border-slate-100">
                <div className="bg-white p-4 flex items-center gap-3">
                    <Wind className="w-5 h-5 text-blue-500" />
                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase">Wind</p>
                        <p className="text-slate-700 font-bold">{weather.windSpeed} <span className="text-xs text-slate-400">kph</span></p>
                    </div>
                </div>
                <div className="bg-white p-4 flex items-center gap-3">
                    <Droplets className="w-5 h-5 text-cyan-500" />
                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase">Humidity</p>
                        <p className="text-slate-700 font-bold">{weather.humidity}%</p>
                    </div>
                </div>
                <div className="bg-white p-4 flex items-center gap-3">
                    <Eye className="w-5 h-5 text-indigo-500" />
                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase">Visibility</p>
                        <p className="text-slate-700 font-bold">{weather.visibility} <span className="text-xs text-slate-400">km</span></p>
                    </div>
                </div>
                <div className="bg-white p-4 flex items-center gap-3">
                    <Sun className="w-5 h-5 text-orange-500" />
                    <div>
                        <p className="text-slate-400 text-xs font-bold uppercase">UV Index</p>
                        <p className="text-slate-700 font-bold">{weather.uv}</p>
                    </div>
                </div>
            </div>

            {/* FORECAST */}
            <div className="bg-slate-50/50 p-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase mb-4">3-Day Forecast</h4>
                <div className="space-y-3">
                    {weather.forecast.map((day, i) => (
                        <div key={day.date} className="flex items-center justify-between">
                            <p className="text-slate-600 font-medium w-16 text-sm">
                                {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                            </p>
                            <div className="flex items-center gap-2 flex-1">
                                <img src={day.icon} alt="weather" className="w-6 h-6" />
                                <span className="text-xs text-slate-500 truncate hidden sm:block">{day.condition}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm font-bold text-slate-700 w-24 justify-end">
                                <span className="text-slate-400">{Math.round(day.minTemp)}°</span>
                                <div className="w-16 h-1 bg-slate-200 rounded-full overflow-hidden relative">
                                    <div className="absolute inset-y-0 bg-slate-900 rounded-full" style={{ left: '20%', right: '20%' }} />
                                </div>
                                <span>{Math.round(day.maxTemp)}°</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
