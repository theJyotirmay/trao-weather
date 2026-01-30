import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import axios from 'axios';
import SavedLocation from '../models/SavedLocation';

// @desc    Get all user locations
// @route   GET /api/locations
// @access  Private
const getLocations = asyncHandler(async (req: Request, res: Response) => {
    const locations = await SavedLocation.find({ userId: req.user._id });
    res.json(locations);
});

// @desc    Add a new location
// @route   POST /api/locations
// @access  Private
const addLocation = asyncHandler(async (req: Request, res: Response) => {
    const { name, country, lat, lon } = req.body;

    if (!name || lat === undefined || lon === undefined) {
        res.status(400);
        throw new Error('Please provide name, lat, and lon');
    }

    // Check valid Lat/Lon
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
        res.status(400);
        throw new Error('Invalid coordinates');
    }

    // Check duplicate
    const exists = await SavedLocation.findOne({
        userId: req.user._id,
        lat,
        lon
    });

    if (exists) {
        res.status(400);
        throw new Error('City already saved');
    }

    const location = await SavedLocation.create({
        userId: req.user._id,
        name,
        country,
        lat,
        lon
    });

    res.status(201).json(location);
});

// @desc    Remove location
// @route   DELETE /api/locations/:id
// @access  Private
const removeLocation = asyncHandler(async (req: Request, res: Response) => {
    const location = await SavedLocation.findById(req.params.id);

    if (!location) {
        res.status(404);
        throw new Error('Location not found');
    }

    // Ensure user owns this location
    if (location.userId.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('Not authorized');
    }

    await location.deleteOne();

    res.json({ message: 'Location removed' });
});

// @desc    Toggle favorite status
// @route   PATCH /api/locations/:id/favorite
// @access  Private
const toggleFavorite = asyncHandler(async (req: Request, res: Response) => {
    const location = await SavedLocation.findById(req.params.id);

    if (!location) {
        res.status(404);
        throw new Error('Location not found');
    }

    if (location.userId.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('Not authorized');
    }

    location.isFavorite = !location.isFavorite;
    await location.save();

    res.json(location);
});

export {
    getLocations,
    addLocation,
    removeLocation,
    toggleFavorite,
    searchLocations
};

// @desc    Search for cities via external API
// @route   GET /api/locations/search?q=query
// @access  Private
const searchLocations = asyncHandler(async (req: Request, res: Response) => {
    const query = req.query.q as string;

    if (!query) {
        res.status(400);
        throw new Error('Query parameter required');
    }

    const API_KEY = process.env.WEATHER_API_KEY;
    // If no key, return mock results
    if (!API_KEY || API_KEY === 'placeholder') {
        res.json([
            { id: 1, name: 'London', region: 'City of London', country: 'United Kingdom', lat: 51.52, lon: -0.11 },
            { id: 2, name: 'Paris', region: 'Ile-de-France', country: 'France', lat: 48.85, lon: 2.35 },
            { id: 3, name: 'New York', region: 'New York', country: 'USA', lat: 40.71, lon: -74.01 },
        ].filter(c => c.name.toLowerCase().includes(query.toLowerCase())));
        return;
    }

    try {
        const response = await axios.get(`https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${query}`);
        res.json(response.data);
    } catch (error) {
        console.error('Search API Error:', error);
        res.status(500);
        throw new Error('Failed to search locations');
    }
});
