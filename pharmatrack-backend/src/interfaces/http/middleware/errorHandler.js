
import { AppError } from '../../../shared/errors.js';

const SQL_ERROR_MAP = {
  2627: { status: 409, message: 'A record with this value already exists (unique constraint).' },
  2601: { status: 409, message: 'A record with this value already exists (unique index).' },
  547: {
    status: 400,
    message:
      'Operation violates a foreign key constraint (referenced record is missing or still in use).',
  },
};

export function errorHandler(err, req, res, next) {
  if (err && SQL_ERROR_MAP[err.number]) {
    const mapped = SQL_ERROR_MAP[err.number];
    return res.status(mapped.status).json({ error: mapped.message, detail: err.message });
  }

  if (err instanceof AppError) {
    const body = { error: err.message };
    if (err.errors) body.errors = err.errors;
    return res.status(err.statusCode).json(body);
  }

  console.error('[Unexpected error]', err);
  return res.status(500).json({ error: 'Internal server error' });
}
