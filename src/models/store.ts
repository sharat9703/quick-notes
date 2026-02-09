import { Note, User, Token } from './types';

class InMemoryStore {
  private users: Map<string, User> = new Map();
  private notes: Map<string, Note> = new Map();
  private tokens: Map<string, Token> = new Map();

  // User operations
  createUser(userId: string): User {
    const user: User = {
      id: userId,
      createdAt: new Date().toISOString()
    };
    this.users.set(userId, user);
    return user;
  }

  getUser(userId: string): User | undefined {
    return this.users.get(userId);
  }

  getOrCreateUser(userId: string): User {
    return this.getUser(userId) || this.createUser(userId);
  }

  // Token operations
  saveToken(token: string, userId: string): void {
    const tokenData: Token = {
      token,
      userId,
      createdAt: new Date().toISOString()
    };
    this.tokens.set(token, tokenData);
  }

  getUserByToken(token: string): string | undefined {
    return this.tokens.get(token)?.userId;
  }

  // Note operations
  createNote(note: Note): Note {
    this.notes.set(note.id, note);
    return note;
  }

  getNoteById(noteId: string): Note | undefined {
    return this.notes.get(noteId);
  }

  getNotesByUserId(userId: string): Note[] {
    return Array.from(this.notes.values())
      .filter(note => note.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  updateNote(noteId: string, updates: Partial<Note>): Note | undefined {
    const note = this.notes.get(noteId);
    if (!note) return undefined;

    const updatedNote = {
      ...note,
      ...updates,
      updatedAt: new Date().toISOString()
    };
    this.notes.set(noteId, updatedNote);
    return updatedNote;
  }

  deleteNote(noteId: string): boolean {
    return this.notes.delete(noteId);
  }
}

export const store = new InMemoryStore();
