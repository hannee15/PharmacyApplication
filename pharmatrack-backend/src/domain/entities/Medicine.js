export const Medicine = {
  name: 'Medicine',
  resource: 'medicines',
  table: 'Medicines',
  pk: 'MedicineID',
  fields: [
    { column: 'Name', name: 'name', type: 'string', length: 150, required: true },
    { column: 'GenericName', name: 'genericName', type: 'string', length: 150 },
    { column: 'DosageForm', name: 'dosageForm', type: 'string', length: 80 },
    { column: 'Strength', name: 'strength', type: 'string', length: 50 },
    { column: 'Barcode', name: 'barcode', type: 'string', length: 50 },
    { column: 'Price', name: 'price', type: 'decimal', required: true },
    { column: 'Manufacturer', name: 'manufacturer', type: 'string', length: 150 },
    { column: 'RequiresPrescription', name: 'requiresPrescription', type: 'bit' },
    { column: 'CategoryID', name: 'categoryId', type: 'int', required: true },
    { column: 'SupplierID', name: 'supplierId', type: 'int', required: true },
  ],
};
