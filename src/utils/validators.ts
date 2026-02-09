export interface ValidationError {
  field: string;
  message: string;
}

export class ValidationResult {
  constructor(
    public isValid: boolean,
    public errors: ValidationError[] = []
  ) {}
}

export const validateNoteCreate = (data: any): ValidationResult => {
  const errors: ValidationError[] = [];

  if (!data.title) {
    errors.push({ field: 'title', message: 'Title is required' });
  } else {
    const trimmedTitle = data.title.trim();
    if (trimmedTitle.length === 0) {
      errors.push({ field: 'title', message: 'Title cannot be empty' });
    } else if (trimmedTitle.length > 80) {
      errors.push({ field: 'title', message: 'Title must be 80 characters or less' });
    }
  }

  if (data.body !== undefined && data.body !== null) {
    if (typeof data.body !== 'string') {
      errors.push({ field: 'body', message: 'Body must be a string' });
    } else if (data.body.length > 500) {
      errors.push({ field: 'body', message: 'Body must be 500 characters or less' });
    }
  }

  return new ValidationResult(errors.length === 0, errors);
};

export const validateNoteUpdate = (data: any): ValidationResult => {
  const errors: ValidationError[] = [];

  if (!data.title && !data.body && data.body !== '') {
    errors.push({ field: 'body', message: 'Must provide at least one field to update (title or body)' });
  }

  if (data.title !== undefined) {
    if (typeof data.title !== 'string') {
      errors.push({ field: 'title', message: 'Title must be a string' });
    } else {
      const trimmedTitle = data.title.trim();
      if (trimmedTitle.length === 0) {
        errors.push({ field: 'title', message: 'Title cannot be empty' });
      } else if (trimmedTitle.length > 80) {
        errors.push({ field: 'title', message: 'Title must be 80 characters or less' });
      }
    }
  }

  if (data.body !== undefined && data.body !== null) {
    if (typeof data.body !== 'string') {
      errors.push({ field: 'body', message: 'Body must be a string' });
    } else if (data.body.length > 500) {
      errors.push({ field: 'body', message: 'Body must be 500 characters or less' });
    }
  }

  return new ValidationResult(errors.length === 0, errors);
};
