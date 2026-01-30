import { WeatherData } from "@/hooks/useWeather";
import { cn } from "@/lib/utils";

interface AqiCardProps {
    data: WeatherData;
}

export default function AqiCard({ data }: AqiCardProps) {
    // WeatherAPI US-EPA Index: 1 (Good) to 6 (Hazardous)
    // But API sometimes returns global indexes.
    // For realism, let's look at the pollutants if available.

    const score = data.aqi['us-epa-index'] || data.aqi.score || 1;

    // Map score (1-6) to standard AQI (0-500 scale approximation for visual)
    const visualAQI = score * 50;

    // Map score to color and label
    const getAQIDetails = (s: number) => {
        if (s <= 1) return { label: 'Good', color: 'from-green-400 to-emerald-500', text: 'Air quality is satisfactory.' };
        if (s <= 2) return { label: 'Moderate', color: 'from-yellow-300 to-yellow-500', text: 'Air quality is acceptable.' };
        if (s <= 3) return { label: 'Unhealthy for Sensitive Groups', color: 'from-orange-400 to-orange-500', text: 'Members of sensitive groups may experience health effects.' };
        if (s <= 4) return { label: 'Unhealthy', color: 'from-orange-600 to-red-500', text: 'Everyone may begin to experience health effects.' };
        if (s <= 5) return { label: 'Very Unhealthy', color: 'from-red-600 to-purple-600', text: 'Health warnings of emergency conditions.' };
        return { label: 'Hazardous', color: 'from-purple-700 to-slate-900', text: 'Health alert: everyone may experience more serious health effects.' };
    };

    const details = getAQIDetails(score);
    const percentage = Math.min((score / 6) * 100, 100);

    return (
        <div className="glass rounded-3xl p-6 text-slate-800 dark:text-white h-full flex flex-col justify-between">
            <h3 className="text-slate-500 dark:text-slate-400 font-semibold mb-4 uppercase text-sm tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Air Quality Index (US EPA)
            </h3>

            <div>
                <p className="text-4xl font-black mb-1 flex items-baseline gap-2">
                    {score}
                    <span className="text-lg font-medium text-slate-500 dark:text-slate-400">/ 6</span>
                </p>
                <p className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${details.color}`}>
                    {details.label}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{details.text}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-white/50 dark:bg-white/5 p-3 rounded-2xl">
                    <p className="text-xs text-slate-500 uppercase">PM2.5</p>
                    <p className="font-bold">{data.aqi.pm2_5 ? data.aqi.pm2_5.toFixed(1) : '--'}</p>
                </div>
                <div className="bg-white/50 dark:bg-white/5 p-3 rounded-2xl">
                    <p className="text-xs text-slate-500 uppercase">PM10</p>
                    <p className="font-bold">{data.aqi.pm10 ? data.aqi.pm10.toFixed(1) : '--'}</p>
                </div>
            </div>

            <div className="mt-8">
                <div className="h-4 bg-slate-100 dark:bg-slate-700 rounded-full relative overflow-hidden">
                    <div
                        className={cn("absolute inset-y-0 left-0 rounded-full bg-gradient-to-r transition-all duration-1000", details.color)}
                        style={{ width: `${percentage}%` }}
                    />
                </div>
                <div className="flex justify-between text-xs text-slate-400 font-medium mt-2">
                    <span>Good</span>
                    <span>Hazardous</span>
                </div>
            </div>
        </div>
    );
}
