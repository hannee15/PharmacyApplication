import { asyncHandler } from '../../shared/asyncHandler.js';

export class BaseController {
  constructor(service) {
    this.service = service;
  }

  getAll = asyncHandler(async (req, res) => {
    res.json(await this.service.list());
  });

  getOne = asyncHandler(async (req, res) => {
    res.json(await this.service.get(Number(req.params.id)));
  });

  create = asyncHandler(async (req, res) => {
    res.status(201).json(await this.service.create(req.body));
  });

  update = asyncHandler(async (req, res) => {
    res.json(await this.service.update(Number(req.params.id), req.body));
  });

  remove = asyncHandler(async (req, res) => {
    await this.service.remove(Number(req.params.id));
    res.status(204).send();
  });
}
