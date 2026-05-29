import { Category } from './Category.js';
import { Supplier } from './Supplier.js';
import { Medicine } from './Medicine.js';
import { Inventory } from './Inventory.js';
import { Patient } from './Patient.js';
import { Doctor } from './Doctor.js';
import { Pharmacist } from './Pharmacist.js';
import { Prescription } from './Prescription.js';
import { Sale } from './Sale.js';

/**
 * Entities served by the generic CRUD pipeline. Sales is intentionally
 * excluded — it has line items and transactional logic, so it gets a
 * dedicated repository/service (but reuses the same controller/router).
 */
export const crudEntities = [
  Category,
  Supplier,
  Medicine,
  Inventory,
  Patient,
  Doctor,
  Pharmacist,
  Prescription,
];

export {
  Category,
  Supplier,
  Medicine,
  Inventory,
  Patient,
  Doctor,
  Pharmacist,
  Prescription,
  Sale,
};
