import { NotFoundError, ValidationError } from '../shared/errors.js';

/**
 * Application service for a generic entity. Holds business rules
 * (validation, existence checks) and orchestrates the repository.
 * Exposes the contract the HTTP controllers depend on:
 * list / get / create / update / remove.
 */
export class BaseService {
  constructor(repository, definition) {
    this.repository = repository;
    this.def = definition;
  }

  /** Checks required fields are present (skipped for partial PATCH/PUT updates). */
  _validate(data, { partial }) {
    if (partial) return;
    const errors = [];
    for (const field of this.def.fields) {
      if (!field.required) continue;
      const value = data[field.name];
      if (value === undefined || value === null || value === '') {
        errors.push(`${field.name} is required`);
      }
    }
    if (errors.length > 0) throw new ValidationError(errors);
  }

  list() {
    return this.repository.findAll();
  }

  async get(id) {
    const record = await this.repository.findById(id);
    if (!record) throw new NotFoundError(this.def.name, id);
    return record;
  }

  create(data) {
    this._validate(data, { partial: false });
    return this.repository.create(data);
  }

  async update(id, data) {
    await this.get(id); // 404 if missing
    this._validate(data, { partial: true });
    return this.repository.update(id, data);
  }

  async remove(id) {
    await this.get(id); // 404 if missing
    await this.repository.remove(id);
  }
}
