import { NotFoundError, ValidationError } from '../shared/errors.js';

const today = () => new Date().toISOString().slice(0, 10);

/**
 * Service for the Sales aggregate. Validates the header + line items,
 * derives totalAmount from the items when not supplied, and merges partial
 * updates with the existing record. Exposes the same contract as BaseService
 * so it can reuse the generic controller/router.
 */
export class SalesService {
  constructor(repository) {
    this.repository = repository;
  }

  _computeTotal(items) {
    return items.reduce(
      (sum, item) => sum + Number(item.quantity) * Number(item.unitPrice),
      0
    );
  }

  _validateItems(items) {
    if (!Array.isArray(items) || items.length === 0) {
      throw new ValidationError(['items must be a non-empty array']);
    }
    const errors = [];
    items.forEach((item, i) => {
      if (item.medicineId == null) errors.push(`items[${i}].medicineId is required`);
      if (item.quantity == null) errors.push(`items[${i}].quantity is required`);
      if (item.unitPrice == null) errors.push(`items[${i}].unitPrice is required`);
    });
    if (errors.length > 0) throw new ValidationError(errors);
  }

  list() {
    return this.repository.findAll();
  }

  async get(id) {
    const sale = await this.repository.findById(id);
    if (!sale) throw new NotFoundError('Sale', id);
    return sale;
  }

  create(data) {
    const errors = [];
    if (data.patientId == null) errors.push('patientId is required');
    if (data.pharmacistId == null) errors.push('pharmacistId is required');
    if (errors.length > 0) throw new ValidationError(errors);
    this._validateItems(data.items);

    return this.repository.create({
      patientId: data.patientId,
      pharmacistId: data.pharmacistId,
      saleDate: data.saleDate || today(),
      totalAmount:
        data.totalAmount != null ? Number(data.totalAmount) : this._computeTotal(data.items),
      items: data.items,
    });
  }

  async update(id, data) {
    const existing = await this.get(id);

    const newItems = Array.isArray(data.items) ? data.items : null;
    if (newItems) this._validateItems(newItems);
    const itemsForTotal = newItems ?? existing.items;

    return this.repository.update(id, {
      patientId: data.patientId ?? existing.patientId,
      pharmacistId: data.pharmacistId ?? existing.pharmacistId,
      saleDate: data.saleDate ?? existing.saleDate,
      totalAmount:
        data.totalAmount != null ? Number(data.totalAmount) : this._computeTotal(itemsForTotal),
      replaceItems: Boolean(newItems),
      items: newItems ?? [],
    });
  }

  async remove(id) {
    await this.get(id);
    await this.repository.remove(id);
  }
}
