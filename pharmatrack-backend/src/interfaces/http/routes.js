import { Router } from 'express';

import { crudEntities } from '../../domain/entities/index.js';
import { BaseRepository } from '../../infrastructure/database/BaseRepository.js';
import { SalesRepository } from '../../infrastructure/database/SalesRepository.js';
import { BaseService } from '../../application/BaseService.js';
import { SalesService } from '../../application/SalesService.js';
import { BaseController } from './BaseController.js';
import { crudRouter } from './crudRouter.js';

/**
 * Composition root for the HTTP layer: wires
 * repository -> service -> controller -> router for each resource and
 * mounts them under their REST paths.
 */
export function buildApiRouter() {
  const router = Router();

  // Generic CRUD resources, assembled from domain metadata.
  for (const definition of crudEntities) {
    const repository = new BaseRepository(definition);
    const service = new BaseService(repository, definition);
    const controller = new BaseController(service);
    router.use(`/${definition.resource}`, crudRouter(controller));
  }

  // Sales aggregate: dedicated repo/service, reuses the generic controller.
  const salesController = new BaseController(new SalesService(new SalesRepository()));
  router.use('/sales', crudRouter(salesController));

  return router;
}
