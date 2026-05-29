export const Inventory = {
  name: 'Inventory',
  resource: 'inventory',
  table: 'Inventory',
  pk: 'InventoryID',
  fields: [
    { column: 'MedicineID', name: 'medicineId', type: 'int', required: true },
    { column: 'BatchNumber', name: 'batchNumber', type: 'string', length: 50, required: true },
    { column: 'Quantity', name: 'quantity', type: 'int' },
    { column: 'ReorderLevel', name: 'reorderLevel', type: 'int' },
    { column: 'ExpiryDate', name: 'expiryDate', type: 'date', required: true },
    { column: 'PurchasePrice', name: 'purchasePrice', type: 'decimal', required: true },
    { column: 'SellingPrice', name: 'sellingPrice', type: 'decimal', required: true },
  ],
};
