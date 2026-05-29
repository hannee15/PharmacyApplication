/**
 * Sales is an aggregate: a Sale header (Sales table) plus a collection of
 * line items (SaleItems table). It is handled by a dedicated repository /
 * service rather than the generic CRUD pipeline, but its field metadata is
 * documented here for reference.
 *
 * API shape returned/accepted by the /api/sales endpoints:
 * {
 *   id, patientId, pharmacistId, saleDate, totalAmount,
 *   items: [ { medicineId, quantity, unitPrice } ]
 * }
 */
export const Sale = {
  name: 'Sale',
  resource: 'sales',
  table: 'Sales',
  pk: 'SaleID',
  fields: [
    { column: 'PatientID', name: 'patientId', type: 'int', required: true },
    { column: 'PharmacistID', name: 'pharmacistId', type: 'int', required: true },
    { column: 'SaleDate', name: 'saleDate', type: 'date' },
    { column: 'TotalAmount', name: 'totalAmount', type: 'decimal' },
  ],
  itemsTable: 'SaleItems',
  itemFields: [
    { column: 'MedicineID', name: 'medicineId', type: 'int', required: true },
    { column: 'Quantity', name: 'quantity', type: 'int', required: true },
    { column: 'UnitPrice', name: 'unitPrice', type: 'decimal', required: true },
  ],
};
