import { WeatherData } from "@/hooks/useWeather";
import CurrentConditions from "./CurrentConditions";
import HourlyForecast from "./HourlyForecast";
import DailyForecast from "./DailyForecast";
import DetailGrid from "./DetailGrid";
import AqiCard from "./AqiCard";
import AstroCard from "./AstroCard";
import AlertBanner from "./AlertBanner";

interface WeatherViewProps {
    data: WeatherData;
}

export default function WeatherView({ data }: WeatherViewProps) {
    return (
        <div className="space-y-6 animate-fade-in-up pb-10">
            {/* Alerts */}
            <AlertBanner data={data} />

            {/* Top Section: Main Weather + Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <CurrentConditions data={data} className="h-full" />
                </div>
                <div className="h-full">
                    <DetailGrid data={data} />
                </div>
            </div>

            {/* Hourly Forecast */}
            <HourlyForecast data={data} />

            {/* Bottom Section: Daily Forecast + Extra Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 10-Day Forecast List */}
                <div className="lg:col-span-1">
                    <DailyForecast data={data} />
                </div>

                {/* Right Column: AQI, Astro, etc */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                        <AqiCard data={data} />
                        <AstroCard data={data} />
                    </div>
                    {/* Placeholder for future Radar or Map */}
                    <div className="glass rounded-3xl p-6 h-64 flex items-center justify-center text-slate-400 bg-slate-200/50 dark:bg-slate-800/50 border-dashed border-2 border-slate-300">
                        <span className="font-medium">Radar Map Coming Soon</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
