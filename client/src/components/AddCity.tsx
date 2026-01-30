import { useState, useEffect } from "react";
import { Search, Plus, MapPin, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLocations, SearchResult } from "@/hooks/useLocations";
import { Card } from "@/components/ui/card";

interface AddCityProps {
    onAdd: (city: SearchResult) => Promise<void>;
}

export default function AddCity({ onAdd }: AddCityProps) {
    const { searchCities } = useLocations();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [searching, setSearching] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.length > 2) {
                setSearching(true);
                try {
                    const data = await searchCities(query);
                    setResults(data);
                    setIsOpen(true);
                } catch (error) {
                    console.error(error);
                } finally {
                    setSearching(false);
                }
            } else {
                setResults([]);
                setIsOpen(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query, searchCities]);

    const handleSelect = async (city: SearchResult) => {
        try {
            await onAdd(city);
            setQuery("");
            setIsOpen(false);
        } catch (error) {
            // Error handling is done in parent or ignored here
        }
    };

    return (
        <div className="relative w-full max-w-md">
            <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search city (e.g. London, Tokyo)..."
                    className="pl-9 h-11 rounded-full border-none shadow-sm bg-white/80 dark:bg-slate-800/80 backdrop-blur-md focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-400"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {searching && (
                    <Loader2 className="absolute right-3 top-3 h-4 w-4 animate-spin text-muted-foreground" />
                )}
            </div>

            {isOpen && results.length > 0 && (
                <Card className="absolute top-full mt-2 w-full z-50 max-h-64 overflow-y-auto glass-card border-white/10">
                    <div className="p-1">
                        {results.map((city) => (
                            <button
                                key={city.id}
                                onClick={() => handleSelect(city)}
                                className="w-full flex items-center gap-3 p-3 rounded-md hover:bg-white/10 transition text-left"
                            >
                                <MapPin size={16} className="text-primary shrink-0" />
                                <div>
                                    <div className="font-medium">{city.name}</div>
                                    <div className="text-xs text-muted-foreground">
                                        {city.region}, {city.country}
                                    </div>
                                </div>
                                <Plus size={16} className="ml-auto text-muted-foreground" />
                            </button>
                        ))}
                    </div>
                </Card>
            )}
        </div>
    );
}
