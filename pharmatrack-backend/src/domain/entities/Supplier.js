export const Supplier = {
  name: 'Supplier',
  resource: 'suppliers',
  table: 'Suppliers',
  pk: 'SupplierID',
  fields: [
    { column: 'Name', name: 'name', type: 'string', length: 150, required: true },
    { column: 'ContactPerson', name: 'contactPerson', type: 'string', length: 100 },
    { column: 'Address', name: 'address', type: 'string', length: 255 },
    { column: 'Phone', name: 'phone', type: 'string', length: 30 },
    { column: 'Email', name: 'email', type: 'string', length: 100 },
  ],
};
