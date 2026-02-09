import { Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { AuthRequest } from '../middleware/auth';
import { store } from '../models/store';
import { Note } from '../models/types';
import { validateNoteCreate, validateNoteUpdate } from '../utils/validators';

export const createNote = (req: AuthRequest, res: Response): void => {
  const validation = validateNoteCreate(req.body);

  if (!validation.isValid) {
    res.status(400).json({ error: validation.errors[0].message });
    return;
  }

  const { title, body } = req.body;
  const note: Note = {
    id: `note_${uuidv4()}`,
    userId: req.userId!,
    title: title.trim(),
    body: body?.trim() || undefined,
    createdAt: new Date().toISOString()
  };

  const created = store.createNote(note);
  res.status(201).json(created);
};

export const getNotes = (req: AuthRequest, res: Response): void => {
  const notes = store.getNotesByUserId(req.userId!);
  res.status(200).json(notes);
};

export const updateNote = (req: AuthRequest, res: Response): void => {
  const { id } = req.params;

  const note = store.getNoteById(id);

  if (!note) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }

  if (note.userId !== req.userId) {
    res.status(403).json({ error: 'Forbidden: You do not own this note' });
    return;
  }

  const validation = validateNoteUpdate(req.body);

  if (!validation.isValid) {
    res.status(400).json({ error: validation.errors[0].message });
    return;
  }

  const updates: Partial<Note> = {};
  if (req.body.title !== undefined) {
    updates.title = req.body.title.trim();
  }
  if (req.body.body !== undefined) {
    updates.body = req.body.body.trim();
  }

  const updated = store.updateNote(id, updates);
  res.status(200).json(updated);
};

export const deleteNote = (req: AuthRequest, res: Response): void => {
  const { id } = req.params;

  const note = store.getNoteById(id);

  if (!note) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }

  if (note.userId !== req.userId) {
    res.status(403).json({ error: 'Forbidden: You do not own this note' });
    return;
  }

  store.deleteNote(id);
  res.status(204).send();
};
