import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import User from '../models/User';

interface DecodedToken extends jwt.JwtPayload {
    userId: string;
}

// Extend Express Request interface to include user
declare global {
    namespace Express {
        interface Request {
            user?: any; // strict typing would involve importing IUser but 'any' suffices for middleware context for now often
        }
    }
}

const protect = async (req: Request, res: Response, next: NextFunction) => {
    let token;

    token = req.cookies.jwt;

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as DecodedToken;

            req.user = await User.findById(decoded.userId).select('-password');

            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    } else {
        res.status(401);
        // In a real error handler we'd pass next(new Error(...)) but for simplicity/direct response:
        res.json({ message: 'Not authorized, no token' });
    }
};

export { protect };
