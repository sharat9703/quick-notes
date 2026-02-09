export interface Note {
  id: string;
  userId: string;
  title: string;
  body?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  createdAt: string;
}

export interface Token {
  token: string;
  userId: string;
  createdAt: string;
}

export interface CreateNoteDto {
  title: string;
  body?: string;
}

export interface UpdateNoteDto {
  title?: string;
  body?: string;
}

export interface AuthRequest extends Request {
  userId?: string;
}
