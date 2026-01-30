import { WeatherData } from "@/hooks/useWeather";
import { AlertTriangle } from "lucide-react";

interface AlertBannerProps {
    data: WeatherData;
}

export default function AlertBanner({ data }: AlertBannerProps) {
    if (!data.alerts || data.alerts.length === 0) return null;

    return (
        <div className="w-full mb-6">
            {data.alerts.map((alert, i) => (
                <div key={i} className="bg-red-500 text-white p-4 rounded-xl shadow-lg flex items-start gap-4 animate-pulse">
                    <AlertTriangle className="w-6 h-6 shrink-0" />
                    <div>
                        <p className="font-bold text-lg">{alert.headline || "Severe Weather Alert"}</p>
                        <p className="text-sm opacity-90">{alert.desc}</p>
                        {alert.areas && <p className="text-xs mt-1 font-mono uppercase bg-red-600 inline-block px-1 rounded">{alert.areas}</p>}
                    </div>
                </div>
            ))}
        </div>
    );
}
