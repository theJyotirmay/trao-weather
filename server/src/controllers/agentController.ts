import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { processAgentRequest } from '../services/agentService';

// @desc    Chat with AI Weather Advisor
// @route   POST /api/agent/chat
// @access  Private
const chatAgent = asyncHandler(async (req: Request, res: Response) => {
    const { message } = req.body;

    if (!message) {
        res.status(400);
        throw new Error('Message is required');
    }

    // req.user is guaranteed by 'protect' middleware
    const result = await processAgentRequest(req.user._id, message);

    res.json(result);
});

export { chatAgent };
