import { WeatherData } from "@/hooks/useWeather";
import { cn } from "@/lib/utils";
// import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
// ScrollArea missing, using standard div

// Assuming ScrollArea might not exist, I'll use a standard div with overflow-x-auto for safety, 
// styled with 'no-scrollbar' if possible or custom css.

interface HourlyForecastProps {
    data: WeatherData;
}

export default function HourlyForecast({ data }: HourlyForecastProps) {
    return (
        <div className="glass rounded-3xl p-6 w-full">
            <h3 className="text-slate-500 dark:text-slate-400 font-semibold mb-4 uppercase text-sm tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Hourly Forecast
            </h3>

            <div className="flex overflow-x-auto pb-4 gap-4 snap-x snap-mandatory scrollbar-hide -mx-2 px-2">
                {data.hourly?.map((hour, i) => {
                    const date = new Date(hour.time_epoch * 1000);
                    const isNow = i === 0; // Rough approximation or compare times

                    return (
                        <div
                            key={hour.time_epoch}
                            className={cn(
                                "flex-none w-20 flex flex-col items-center gap-3 p-4 rounded-2xl snap-center transition-all",
                                "hover:bg-white/40 dark:hover:bg-white/10",
                                isNow ? "bg-blue-500 text-white shadow-lg scale-105" : "text-slate-700 dark:text-slate-200"
                            )}
                        >
                            <span className="text-sm font-medium">
                                {date.getHours() === new Date().getHours() ? 'Now' :
                                    date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }).replace(':00', '')}
                            </span>

                            <img src={hour.condition.icon} alt={hour.condition.text} className="w-10 h-10 object-contain" />

                            <span className="text-lg font-bold">
                                {Math.round(hour.temp_c)}°
                            </span>

                            <div className="flex flex-col items-center gap-1">
                                {hour.chance_of_rain > 0 && (
                                    <span className="text-[10px] font-bold text-blue-400">
                                        {hour.chance_of_rain}%
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
