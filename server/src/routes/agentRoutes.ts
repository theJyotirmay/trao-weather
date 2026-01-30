import express from 'express';
import { protect } from '../middleware/authMiddleware';
import { chatAgent } from '../controllers/agentController';

const router = express.Router();

router.use(protect);

router.post('/chat', chatAgent);

export default router;
