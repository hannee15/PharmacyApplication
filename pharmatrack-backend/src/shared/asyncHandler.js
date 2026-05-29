/**
 * Wraps an async Express handler so any rejected promise is forwarded
 * to the centralized error-handling middleware instead of crashing.
 */
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
