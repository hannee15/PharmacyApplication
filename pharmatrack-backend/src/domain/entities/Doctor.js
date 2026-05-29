export const Doctor = {
  name: 'Doctor',
  resource: 'doctors',
  table: 'Doctors',
  pk: 'DoctorID',
  fields: [
    { column: 'Name', name: 'name', type: 'string', length: 100, required: true },
    { column: 'Surname', name: 'surname', type: 'string', length: 100, required: true },
    { column: 'Specialization', name: 'specialization', type: 'string', length: 100 },
    { column: 'Address', name: 'address', type: 'string', length: 255 },
    { column: 'Phone', name: 'phone', type: 'string', length: 30 },
    { column: 'Email', name: 'email', type: 'string', length: 100 },
    { column: 'LicenseNumber', name: 'licenseNumber', type: 'string', length: 50, required: true },
  ],
};
