import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import { createNoteRateLimiter } from '../middleware/rateLimiter';
import { createNote, getNotes, updateNote, deleteNote } from '../controllers/notes.controller';

const router = Router();

// All routes require authentication
router.use(authenticate);

router.post('/', createNoteRateLimiter, createNote);
router.get('/', getNotes);
router.patch('/:id', updateNote);
router.delete('/:id', deleteNote);

export default router;
