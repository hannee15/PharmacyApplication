import { Router } from 'express';


export function crudRouter(controller) {
  const router = Router();
  router.get('/', controller.getAll);
  router.post('/', controller.create);
  router.get('/:id', controller.getOne);
  router.put('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
