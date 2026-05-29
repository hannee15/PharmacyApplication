export const Patient = {
  name: 'Patient',
  resource: 'patients',
  table: 'Patients',
  pk: 'PatientID',
  fields: [
    { column: 'Name', name: 'name', type: 'string', length: 100, required: true },
    { column: 'Surname', name: 'surname', type: 'string', length: 100, required: true },
    { column: 'Address', name: 'address', type: 'string', length: 255 },
    { column: 'Phone', name: 'phone', type: 'string', length: 30 },
    { column: 'DOB', name: 'dob', type: 'date' },
    { column: 'Gender', name: 'gender', type: 'string', length: 20 },
    { column: 'Allergies', name: 'allergies', type: 'string', length: 255 },
  ],
};
