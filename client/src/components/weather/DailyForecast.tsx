import { WeatherData } from "@/hooks/useWeather";
import { Droplets } from "lucide-react";

interface DailyForecastProps {
    data: WeatherData;
}

export default function DailyForecast({ data }: DailyForecastProps) {
    const forecast = data.forecast || [];
    // Find global min and max for the bar visualization
    const weekMin = Math.min(...forecast.map(d => d.minTemp));
    const weekMax = Math.max(...forecast.map(d => d.maxTemp));
    const range = weekMax - weekMin;

    return (
        <div className="glass rounded-3xl p-6 h-full text-slate-800 dark:text-white">
            <h3 className="text-slate-500 dark:text-slate-400 font-semibold mb-6 uppercase text-sm tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                10-Day Forecast
            </h3>

            <div className="space-y-1">
                {forecast.map((day, i) => {
                    const date = new Date(day.date);
                    const isToday = new Date().toDateString() === date.toDateString();

                    // Calc bar positions
                    const left = ((day.minTemp - weekMin) / range) * 100;
                    const width = ((day.maxTemp - day.minTemp) / range) * 100;

                    return (
                        <div key={day.date} className="grid grid-cols-[3rem_2rem_1fr] md:grid-cols-[4rem_3rem_1fr] gap-4 items-center py-3 border-b border-slate-100/10 last:border-0 hover:bg-white/10 rounded-lg px-2 transition-colors">
                            <span className="font-medium text-slate-700 dark:text-slate-200">
                                {isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' })}
                            </span>

                            <div className="flex flex-col items-center">
                                <img src={day.icon} alt={day.condition} className="w-8 h-8 object-contain" />
                                {day.rainChance > 20 && (
                                    <span className="text-[10px] text-blue-500 font-bold flex items-center">
                                        {day.rainChance}%
                                    </span>
                                )}
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-right w-8 text-slate-500 dark:text-slate-400 font-medium">{Math.round(day.minTemp)}°</span>

                                {/* Temperature Bar */}
                                <div className="flex-1 h-1.5 bg-slate-200 dark:bg-white/10 rounded-full relative overflow-hidden">
                                    <div
                                        className="absolute h-full rounded-full bg-gradient-to-r from-blue-400 to-orange-400"
                                        style={{
                                            left: `${Math.max(0, left)}%`,
                                            width: `${Math.max(5, width)}%`
                                        }}
                                    />
                                </div>

                                <span className="text-left w-8 font-medium">{Math.round(day.maxTemp)}°</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
