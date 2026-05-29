/**
 * Operational errors that the API knows how to translate into HTTP responses.
 * Anything that is NOT an AppError is treated as an unexpected 500.
 */
export class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.isOperational = true;
  }
}

export class NotFoundError extends AppError {
  constructor(resource, id) {
    super(`${resource} with id ${id} was not found`, 404);
  }
}

export class ValidationError extends AppError {
  constructor(errors) {
    super('Validation failed', 400);
    this.errors = Array.isArray(errors) ? errors : [errors];
  }
}
