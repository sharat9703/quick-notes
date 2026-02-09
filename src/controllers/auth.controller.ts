import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { store } from '../models/store';

export const mockLogin = (req: Request, res: Response): void => {
  const { userId } = req.body;

  if (!userId || typeof userId !== 'string' || userId.trim().length === 0) {
    res.status(400).json({ error: 'userId is required and must be a non-empty string' });
    return;
  }

  // Create or get user
  store.getOrCreateUser(userId.trim());

  // Generate token
  const token = uuidv4();
  store.saveToken(token, userId.trim());

  res.status(200).json({ token });
};
