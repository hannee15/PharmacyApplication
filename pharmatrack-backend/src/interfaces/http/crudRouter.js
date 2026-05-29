import { Router } from 'express';

/**
 * Builds a standard REST router for a controller:
 *   GET    /          -> list
 *   POST   /          -> create
 *   GET    /:id       -> read one
 *   PUT    /:id       -> update
 *   DELETE /:id       -> delete
 */
export function crudRouter(controller) {
  const router = Router();
  router.get('/', controller.getAll);
  router.post('/', controller.create);
  router.get('/:id', controller.getOne);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
