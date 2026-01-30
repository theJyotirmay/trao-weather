import { WeatherData } from "@/hooks/useWeather";
import { Moon, Sun } from "lucide-react";

interface AstroCardProps {
    data: WeatherData;
}

export default function AstroCard({ data }: AstroCardProps) {
    return (
        <div className="glass rounded-3xl p-6 h-full flex flex-col justify-between">
            <h3 className="text-slate-500 dark:text-slate-400 font-semibold mb-4 uppercase text-sm tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-400" />
                Sun & Moon
            </h3>

            {/* Simple visualization: Sunrise/Sunset list for now, 
                could be an arc canvas later for extreme aesthetics. */}

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Sun className="w-8 h-8 text-orange-400" />
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Sunrise</p>
                            <p className="text-xl font-bold text-slate-800 dark:text-white">{data.astro?.sunrise}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-xs text-slate-400">Sunset: {data.astro?.sunset}</span>
                    </div>
                </div>

                <div className="h-1 bg-slate-100 dark:bg-slate-700 relative rounded-full mx-2">
                    {/* Fake progress for visual appeal - ideally calc time of day */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full flex justify-between px-0">
                        <div className="w-2 h-2 rounded-full bg-orange-400" /> {/* Rise */}
                        <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" /> {/* Set */}
                    </div>
                    <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-orange-500 shadow-lg ring-4 ring-orange-200 dark:ring-orange-900" /> {/* Current Sun Position (Mock) */}
                </div>

                <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-3">
                        <Moon className="w-8 h-8 text-indigo-400" />
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Moon Phase</p>
                            <p className="text-lg font-bold text-slate-800 dark:text-white">{data.astro?.moon_phase}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-400 uppercase font-bold">Illumination</p>
                        <p className="text-lg font-bold text-slate-800 dark:text-white">{data.astro?.moon_illumination}%</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
