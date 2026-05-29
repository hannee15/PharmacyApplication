export const Pharmacist = {
  name: 'Pharmacist',
  resource: 'pharmacists',
  table: 'Pharmacists',
  pk: 'PharmacistID',
  fields: [
    { column: 'Name', name: 'name', type: 'string', length: 100, required: true },
    { column: 'Surname', name: 'surname', type: 'string', length: 100, required: true },
    { column: 'Address', name: 'address', type: 'string', length: 255 },
    { column: 'Phone', name: 'phone', type: 'string', length: 30 },
    { column: 'LicenseNumber', name: 'licenseNumber', type: 'string', length: 50, required: true },
    { column: 'HireDate', name: 'hireDate', type: 'date' },
    { column: 'YearsExperience', name: 'yearsExperience', type: 'int' },
  ],
};
