import express from 'express';
import { protect } from '../middleware/authMiddleware';
import { getWeather } from '../controllers/weatherController';

const router = express.Router();

router.use(protect);

router.get('/', getWeather);

export default router;
