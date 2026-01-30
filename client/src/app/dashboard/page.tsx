"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useAuth } from "@/context/AuthContext";
import { useLocations } from "@/hooks/useLocations";
import AddCity from "@/components/AddCity";
import ActiveWeather from "@/components/ActiveWeather";
import { Loader2, MapPin, Search, Star, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function DashboardPage() {
    const { user } = useAuth();
    const { locations, loading, addLocation, removeLocation, toggleFavorite } = useLocations();
    const [activeLocationId, setActiveLocationId] = useState<string | null>(null);

    // Set default active location
    useEffect(() => {
        if (!activeLocationId && locations.length > 0) {
            setActiveLocationId(locations[0]._id);
        }
    }, [locations, activeLocationId]);

    const activeLocation = locations.find(l => l._id === activeLocationId) || locations[0];

    return (
        <DashboardLayout>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950/50 pb-20">
                {/* Header / Config Area */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 p-1">
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                {activeLocation ? activeLocation.name : "Weather Dashboard"}
                            </h1>
                            {activeLocation && (
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => toggleFavorite(activeLocation._id)}
                                        className={cn(
                                            "p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors",
                                            activeLocation.isFavorite ? "text-yellow-400" : "text-slate-400"
                                        )}
                                        title={activeLocation.isFavorite ? "Unfavorite" : "Favorite"}
                                    >
                                        <Star className={cn("w-5 h-5", activeLocation.isFavorite && "fill-current")} />
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (confirm(`Are you sure you want to remove ${activeLocation.name}?`)) {
                                                removeLocation(activeLocation._id);
                                                setActiveLocationId(null); // Reset active to prevent showing deleted
                                            }
                                        }}
                                        className="p-2 rounded-full text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 transition-colors"
                                        title="Remove Location"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            )}
                        </div>
                        <p className="text-muted-foreground mt-1 flex items-center gap-2">
                            {activeLocation && <MapPin className="w-4 h-4 text-blue-500" />}
                            {activeLocation ? activeLocation.country : `Welcome, ${user?.name}`}
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Location Switcher (Horizontal Scroll for mobile friendliness) */}
                        {/* Location Switcher */}
                        <div className="relative z-20">
                            <Select
                                value={activeLocationId || ""}
                                onValueChange={setActiveLocationId}
                            >
                                <SelectTrigger className="w-[180px] h-10 rounded-full border-0 bg-white dark:bg-zinc-800 shadow-md ring-1 ring-black/5 dark:ring-white/10 text-sm font-semibold text-slate-700 dark:text-slate-200">
                                    <SelectValue placeholder="Select City" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-black/5 dark:border-white/10 shadow-xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl">
                                    {locations.map((loc) => (
                                        <SelectItem key={loc._id} value={loc._id} className="cursor-pointer font-medium">
                                            {loc.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <AddCity onAdd={async (city) => {
                            await addLocation(city);
                        }} />
                    </div>
                </div>

                {/* Content Area */}
                {loading ? (
                    <div className="flex justify-center items-center h-96">
                        <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    </div>
                ) : locations.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 text-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                        <Search className="w-16 h-16 text-slate-300 mb-4" />
                        <h3 className="text-xl font-bold text-slate-700">No Locations Added</h3>
                        <p className="text-slate-500 max-w-sm mt-2 mb-6">
                            Search for a city above to start tracking real-time weather, forecasts, and air quality.
                        </p>
                    </div>
                ) : (
                    activeLocation && (
                        <div key={activeLocation._id} className="animate-fade-in-up">
                            <ActiveWeather lat={activeLocation.lat} lon={activeLocation.lon} />
                        </div>
                    )
                )}
            </div>
        </DashboardLayout>
    );
}
