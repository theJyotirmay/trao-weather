import express from 'express';
import {
    registerUser,
    authUser,
    logoutUser,
    getUserProfile
} from '../controllers/authController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/logout', logoutUser);
router.get('/me', protect, getUserProfile);

export default router;
