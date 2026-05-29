export const Prescription = {
  name: 'Prescription',
  resource: 'prescriptions',
  table: 'Prescriptions',
  pk: 'PrescriptionID',
  fields: [
    { column: 'PatientID', name: 'patientId', type: 'int', required: true },
    { column: 'DoctorID', name: 'doctorId', type: 'int', required: true },
    { column: 'PharmacistID', name: 'pharmacistId', type: 'int', required: true },
    { column: 'MedicineID', name: 'medicineId', type: 'int', required: true },
    { column: 'Dosage', name: 'dosage', type: 'string', length: 150 },
    { column: 'Quantity', name: 'quantity', type: 'int' },
    { column: 'IssueDate', name: 'issueDate', type: 'date', required: true },
    { column: 'Status', name: 'status', type: 'string', length: 30 },
  ],
};
