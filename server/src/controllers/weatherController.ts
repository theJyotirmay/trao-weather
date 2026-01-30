import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { getWeatherForLocation } from '../services/weatherService';

// @desc    Get weather for a specific coordinate
// @route   GET /api/weather?lat=X&lon=Y
// @access  Private
const getWeather = asyncHandler(async (req: Request, res: Response) => {
    const latStr = req.query.lat as string;
    const lonStr = req.query.lon as string;

    if (!latStr || !lonStr) {
        res.status(400);
        throw new Error('Latitude and Longitude required');
    }

    const lat = parseFloat(latStr);
    const lon = parseFloat(lonStr);

    if (isNaN(lat) || isNaN(lon)) {
        res.status(400);
        throw new Error('Invalid coordinates');
    }

    const data = await getWeatherForLocation(lat, lon);

    res.json(data);
});

export { getWeather };
