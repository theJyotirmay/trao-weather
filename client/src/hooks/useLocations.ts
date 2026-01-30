import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';

export interface SavedLocation {
    _id: string;
    name: string;
    country?: string;
    lat: number;
    lon: number;
    isFavorite: boolean;
}

export interface SearchResult {
    id: number;
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
}

export const useLocations = () => {
    const [locations, setLocations] = useState<SavedLocation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchLocations = useCallback(async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/locations');
            // Sort: Favorites first
            const sorted = data.sort((a: SavedLocation, b: SavedLocation) =>
                (a.isFavorite === b.isFavorite) ? 0 : a.isFavorite ? -1 : 1
            );
            setLocations(sorted);
        } catch (err) {
            setError('Failed to load locations');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchLocations();
    }, [fetchLocations]);

    const addLocation = async (city: SearchResult) => {
        try {
            const { data } = await api.post('/locations', {
                name: city.name,
                country: city.country,
                lat: city.lat,
                lon: city.lon
            });
            setLocations(prev => [...prev, data]);
            // Success

        } catch (err: any) {
            throw new Error(err.response?.data?.message || 'Failed to add city');
        }
    };

    const removeLocation = async (id: string) => {
        try {
            await api.delete(`/locations/${id}`);
            setLocations(prev => prev.filter(l => l._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const toggleFavorite = async (id: string) => {
        try {
            const { data } = await api.patch(`/locations/${id}/favorite`);
            setLocations(prev => {
                const updated = prev.map(l => l._id === id ? data : l);
                return updated.sort((a, b) => (a.isFavorite === b.isFavorite) ? 0 : a.isFavorite ? -1 : 1);
            });
        } catch (err) {
            console.error(err);
        }
    };

    const searchCities = async (query: string): Promise<SearchResult[]> => {
        if (!query) return [];
        const { data } = await api.get(`/locations/search?q=${query}`);
        return data;
    };

    return {
        locations,
        loading,
        error,
        addLocation,
        removeLocation,
        toggleFavorite,
        searchCities,
        refresh: fetchLocations
    };
};
