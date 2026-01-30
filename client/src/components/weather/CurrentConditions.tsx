import { WeatherData } from "@/hooks/useWeather";
import { ArrowDown, ArrowUp, Droplets, Wind } from "lucide-react";
import { cn } from "@/lib/utils";

interface CurrentConditionsProps {
    data: WeatherData;
    className?: string; // Allow custom classes
}

export default function CurrentConditions({ data, className }: CurrentConditionsProps) {
    const isDay = data.icon.includes('day');

    return (
        <div className={cn("glass rounded-3xl p-8 text-slate-800 dark:text-white relative overflow-hidden", className)}>
            {/* Background Gradient/Effect based on day/night or condition could go here */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-900/20 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left space-y-2">
                    <div className="flex items-center justify-center md:justify-start gap-2">
                        <span className="px-3 py-1 rounded-full bg-slate-100/50 dark:bg-white/10 text-sm font-semibold backdrop-blur-md border border-white/20">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </span>
                    </div>

                    <h1 className="text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                        {Math.round(data.temp)}°
                    </h1>

                    <div className="space-y-1">
                        <p className="text-2xl font-medium text-slate-600 dark:text-slate-300">{data.conditions}</p>
                        <div className="flex items-center justify-center md:justify-start gap-4 text-slate-500 dark:text-slate-400 font-medium">
                            <span className="flex items-center">
                                <ArrowUp className="w-4 h-4 mr-1" />
                                {data.forecast?.[0] ? Math.round(data.forecast[0].maxTemp) : '--'}°
                            </span>
                            <span className="flex items-center">
                                <ArrowDown className="w-4 h-4 mr-1" />
                                {data.forecast?.[0] ? Math.round(data.forecast[0].minTemp) : '--'}°
                            </span>
                            <span>Feels like {Math.round(data.feelsLike)}°</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-4">
                    {/* Large Icon */}
                    <div className="w-48 h-48 relative drop-shadow-2xl animate-fade-in-up filter dark:brightness-110">
                        <img
                            src={data.icon.replace('64x64', '128x128')}
                            alt={data.conditions}
                            className="w-full h-full object-contain scale-125"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
