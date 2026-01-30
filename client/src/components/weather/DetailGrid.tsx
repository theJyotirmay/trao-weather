import { WeatherData } from "@/hooks/useWeather";
import { Eye, Gauge, Droplets, Sun, Wind, Umbrella, Waves } from "lucide-react";

interface DetailGridProps {
    data: WeatherData;
}

export default function DetailGrid({ data }: DetailGridProps) {
    const details = [
        {
            label: 'UV Index',
            value: data.uv,
            desc: data.uv > 5 ? 'High' : 'Low',
            icon: Sun, // Keeping generic Sun for now, looks cleaner
            color: 'text-orange-500'
        },
        {
            label: 'Humidity',
            value: `${data.humidity}%`,
            desc: `Dew Point: ${Math.round(data.temp - ((100 - data.humidity) / 5))}°`,
            icon: Droplets,
            color: 'text-blue-500'
        },
        {
            label: 'Wind',
            value: `${data.windSpeed} km/h`,
            desc: `Direction: ${data.windDir}`,
            icon: Wind,
            color: 'text-slate-500'
        },
        {
            label: 'Pressure',
            value: `${data.pressure} mb`,
            desc: 'Steady',
            icon: Gauge,
            color: 'text-emerald-500'
        },
        {
            label: 'Visibility',
            value: `${data.visibility} km`,
            desc: 'Clear view',
            icon: Eye,
            color: 'text-indigo-500'
        },
        {
            label: 'Precipitation', // Fallback if not available directly in 'current' but implied
            value: `${data.forecast[0]?.rainChance || 0}%`,
            desc: 'Chance of rain',
            icon: Umbrella,
            color: 'text-blue-400'
        }
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 h-full">
            {details.map((item) => (
                <div key={item.label} className="glass-card p-4 rounded-2xl flex flex-col justify-between aspect-square md:aspect-auto md:h-32">
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
                        <item.icon className={`w-4 h-4 ${item.color}`} />
                        <span className="text-xs font-bold uppercase tracking-wider">{item.label}</span>
                    </div>

                    <div>
                        <p className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">
                            {item.value}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-full truncate">
                            {item.desc}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}
