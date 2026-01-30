import express from 'express';
import { protect } from '../middleware/authMiddleware';
import {
    getLocations,
    addLocation,
    removeLocation,
    toggleFavorite,
    searchLocations
} from '../controllers/locationController';

const router = express.Router();

router.use(protect); // All routes private

router.get('/search', searchLocations);

router.route('/')
    .get(getLocations)
    .post(addLocation);

router.route('/:id')
    .delete(removeLocation);

router.patch('/:id/favorite', toggleFavorite);

export default router;
