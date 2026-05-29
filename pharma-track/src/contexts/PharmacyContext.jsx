import { createContext, useState } from "react";

export const PharmacyContext = createContext();

const initialMedicines = [
  { id: 1, name: "Amoxicillin", genericName: "Amoxicillin Trihydrate", dosageForm: "Capsule", strength: "500mg", barcode: "MED001", price: 12.50, manufacturer: "PharmaCo", categoryId: 1, supplierId: 1, requiresPrescription: true },
  { id: 2, name: "Paracetamol", genericName: "Acetaminophen", dosageForm: "Tablet", strength: "500mg", barcode: "MED002", price: 4.99, manufacturer: "HealthGen", categoryId: 2, supplierId: 2, requiresPrescription: false },
  { id: 3, name: "Vitamin C", genericName: "Ascorbic Acid", dosageForm: "Tablet", strength: "1000mg", barcode: "MED003", price: 8.00, manufacturer: "VitaPlus", categoryId: 3, supplierId: 1, requiresPrescription: false },
  { id: 4, name: "Ibuprofen", genericName: "Ibuprofen", dosageForm: "Tablet", strength: "400mg", barcode: "MED004", price: 6.75, manufacturer: "MedCore", categoryId: 2, supplierId: 3, requiresPrescription: false },
  { id: 5, name: "Metformin", genericName: "Metformin HCl", dosageForm: "Tablet", strength: "850mg", barcode: "MED005", price: 15.20, manufacturer: "DiaCare", categoryId: 4, supplierId: 2, requiresPrescription: true },
];

const initialPatients = [
  { id: 1, name: "Hana", surname: "Xheladini", address: "RR. 101 Zheline", phone: "070-123-456", dob: "2006-01-15", gender: "Female", allergies: "Penicillin" },
  { id: 2, name: "Natyra", surname: "Hoxha", address: "RR. 500 Struge", phone: "071-987-654", dob: "2004-09-14", gender: "Female", allergies: "None" },
  { id: 3, name: "Rrita", surname: "Memeti", address: "RR. 201 Tetove", phone: "072-456-789", dob: "2005-06-17", gender: "Female", allergies: "Sulfonamides" },
];

const initialDoctors = [
  { id: 1, name: "Dr. Remzije", surname: "snfobdfdsf", specialization: "General Practitioner", address: "Klinicki Centar, Skopje", phone: "070-111-222", email: "remzije@clinic.mk", licenseNumber: "LIC-2021-001" },
  { id: 2, name: "Dr. Linda", surname: "sabnndoubas", specialization: "Cardiologist", address: "Privatna Ordinacija, Skopje", phone: "070-333-444", email: "m.angelovska@medic.mk", licenseNumber: "LIC-2019-042" },
];

const initialPharmacists = [
  { id: 1, name: "Xhemile", surname: "Zeqiri", address: "ul. Ilinden 22, Skopje", phone: "070-555-666", licenseNumber: "PH-001", hireDate: "2020-01-15", yearsExperience: 5 },
  { id: 2, name: "Era", surname: "Fejzullai", address: "ul. Makedonija 3, Skopje", phone: "070-777-888", licenseNumber: "PH-002", hireDate: "2018-06-01", yearsExperience: 7 },
];

const initialSuppliers = [
  { id: 1, name: "Alkaloid Skopje", contactPerson: "Zoran Iliev", address: "Industrijska zona bb, Skopje", phone: "02-312-4567", email: "info@medsupply.mk" },
  { id: 2, name: "PharmaDist MK", contactPerson: "Vesna Ristova", address: "ul. Industriska 8, Tetovo", phone: "044-123-456", email: "vesna@pharmadist.mk" },
  { id: 3, name: "EuroPharma Import", contactPerson: "Igor Petrov", address: "Aerodrom bb, Skopje", phone: "02-456-7890", email: "igor@europharma.mk" },
];

const initialCategories = [
  { id: 1, name: "Antibiotics", description: "Medicines that kill or inhibit bacteria" },
  { id: 2, name: "Analgesics", description: "Pain-relieving medicines" },
  { id: 3, name: "Vitamins & Supplements", description: "Nutritional supplements" },
  { id: 4, name: "Antidiabetics", description: "Medicines for diabetes management" },
];

const initialInventory = [
  { id: 1, medicineId: 1, batchNumber: "BATCH-A001", quantity: 150, reorderLevel: 30, expiryDate: "2026-12-31", purchasePrice: 8.00, sellingPrice: 12.50 },
  { id: 2, medicineId: 2, batchNumber: "BATCH-B001", quantity: 12, reorderLevel: 20, expiryDate: "2025-08-15", purchasePrice: 2.50, sellingPrice: 4.99 },
  { id: 3, medicineId: 3, batchNumber: "BATCH-C001", quantity: 200, reorderLevel: 50, expiryDate: "2027-03-20", purchasePrice: 4.00, sellingPrice: 8.00 },
  { id: 4, medicineId: 4, batchNumber: "BATCH-D001", quantity: 80, reorderLevel: 25, expiryDate: "2026-06-10", purchasePrice: 3.50, sellingPrice: 6.75 },
  { id: 5, medicineId: 5, batchNumber: "BATCH-E001", quantity: 5, reorderLevel: 15, expiryDate: "2025-07-01", purchasePrice: 9.00, sellingPrice: 15.20 },
];

const initialPrescriptions = [
  { id: 1, patientId: 1, doctorId: 1, pharmacistId: 1, medicineId: 1, dosage: "500mg twice daily", quantity: 14, issueDate: "2025-05-10", status: "Dispensed" },
  { id: 2, patientId: 2, doctorId: 2, pharmacistId: 2, medicineId: 5, dosage: "850mg with meals", quantity: 30, issueDate: "2025-05-18", status: "Pending" },
];

const initialSales = [
  { id: 1, patientId: 1, pharmacistId: 1, saleDate: "2025-05-10", totalAmount: 12.50, items: [{ medicineId: 1, quantity: 1, unitPrice: 12.50 }] },
  { id: 2, patientId: 2, pharmacistId: 2, saleDate: "2025-05-18", totalAmount: 13.74, items: [{ medicineId: 2, quantity: 2, unitPrice: 4.99 }, { medicineId: 3, quantity: 1, unitPrice: 8.00 }] },
];

export const PharmacyProvider = ({ children }) => {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [patients, setPatients] = useState(initialPatients);
  const [doctors, setDoctors] = useState(initialDoctors);
  const [pharmacists, setPharmacists] = useState(initialPharmacists);
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [categories, setCategories] = useState(initialCategories);
  const [inventory, setInventory] = useState(initialInventory);
  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);
  const [sales, setSales] = useState(initialSales);

  // Helpers
  const getCategoryName = (id) => categories.find(c => c.id === id)?.name || "—";
  const getSupplierName = (id) => suppliers.find(s => s.id === id)?.name || "—";
  const getMedicineName = (id) => medicines.find(m => m.id === id)?.name || "—";
  const getPatientName = (id) => { const p = patients.find(p => p.id === id); return p ? `${p.name} ${p.surname}` : "—"; };
  const getDoctorName = (id) => { const d = doctors.find(d => d.id === id); return d ? `${d.name} ${d.surname}` : "—"; };
  const getPharmacistName = (id) => { const ph = pharmacists.find(p => p.id === id); return ph ? `${ph.name} ${ph.surname}` : "—"; };

  const addRecord = (setter, records, newItem) => {
    const id = records.length > 0 ? Math.max(...records.map(r => r.id)) + 1 : 1;
    setter([...records, { ...newItem, id }]);
  };

  const deleteRecord = (setter, records, id) => {
    setter(records.filter(r => r.id !== id));
  };

  return (
    <PharmacyContext.Provider value={{
      medicines, setMedicines,
      patients, setPatients,
      doctors, setDoctors,
      pharmacists, setPharmacists,
      suppliers, setSuppliers,
      categories, setCategories,
      inventory, setInventory,
      prescriptions, setPrescriptions,
      sales, setSales,
      getCategoryName, getSupplierName, getMedicineName,
      getPatientName, getDoctorName, getPharmacistName,
      addRecord, deleteRecord,
    }}>
      {children}
    </PharmacyContext.Provider>
  );
};
