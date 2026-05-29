import { NotFoundError, ValidationError } from '../shared/errors.js';


export class BaseService {
  constructor(repository, definition) {
    this.repository = repository;
    this.def = definition;
  }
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
    await this.get(id); 
    this._validate(data, { partial: true });
    return this.repository.update(id, data);
  }

  async remove(id) {
    await this.get(id); 
    await this.repository.remove(id);
  }
}
