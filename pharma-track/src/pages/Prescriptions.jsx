import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, Select, SubmitButton } from "../components/FormField";

export const Prescriptions = () => {
  const {
    prescriptions, setPrescriptions,
    patients, doctors, pharmacists, medicines,
    getPatientName, getDoctorName, getPharmacistName, getMedicineName,
    addRecord, deleteRecord,
  } = useContext(PharmacyContext);

  const [showModal, setShowModal] = useState(false);

  const patientRef = useRef();
  const doctorRef = useRef();
  const pharmacistRef = useRef();
  const medicineRef = useRef();
  const dosageRef = useRef();
  const quantityRef = useRef();
  const issueDateRef = useRef();
  const statusRef = useRef();

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setPrescriptions, prescriptions, {
      patientId: parseInt(patientRef.current.value),
      doctorId: parseInt(doctorRef.current.value),
      pharmacistId: parseInt(pharmacistRef.current.value),
      medicineId: parseInt(medicineRef.current.value),
      dosage: dosageRef.current.value,
      quantity: parseInt(quantityRef.current.value),
      issueDate: issueDateRef.current.value,
      status: statusRef.current.value,
    });
    setShowModal(false);
  };

  const statusStyle = (s) => {
    if (s === "Dispensed") return "bg-green-100 text-green-700";
    if (s === "Pending") return "bg-amber-100 text-amber-700";
    return "bg-slate-100 text-slate-600";
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "patientId", label: "Patient", render: (r) => getPatientName(r.patientId) },
    { key: "doctorId", label: "Doctor", render: (r) => getDoctorName(r.doctorId) },
    { key: "pharmacistId", label: "Dispensed By", render: (r) => getPharmacistName(r.pharmacistId) },
    { key: "medicineId", label: "Medicine", render: (r) => getMedicineName(r.medicineId) },
    { key: "dosage", label: "Dosage" },
    { key: "quantity", label: "Qty" },
    { key: "issueDate", label: "Issue Date" },
    { key: "status", label: "Status", render: (r) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusStyle(r.status)}`}>{r.status}</span>
    )},
  ];

  return (
    <>
      <PageHeader icon="📋" title="Prescriptions" subtitle="Prescription records linking patients, doctors & medicines" count={prescriptions.length}>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
          + Add Prescription
        </button>
      </PageHeader>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={prescriptions} onDelete={(id) => deleteRecord(setPrescriptions, prescriptions, id)} />
      </div>

      {showModal && (
        <Modal title="Add Prescription" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Patient">
                <Select ref={patientRef} required>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name} {p.surname}</option>)}
                </Select>
              </FormField>
              <FormField label="Doctor">
                <Select ref={doctorRef} required>
                  {doctors.map(d => <option key={d.id} value={d.id}>{d.name} {d.surname}</option>)}
                </Select>
              </FormField>
              <FormField label="Dispensed By (Pharmacist)">
                <Select ref={pharmacistRef} required>
                  {pharmacists.map(ph => <option key={ph.id} value={ph.id}>{ph.name} {ph.surname}</option>)}
                </Select>
              </FormField>
              <FormField label="Medicine">
                <Select ref={medicineRef} required>
                  {medicines.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </Select>
              </FormField>
              <FormField label="Dosage Instructions"><Input ref={dosageRef} placeholder="500mg twice daily" required /></FormField>
              <FormField label="Quantity"><Input ref={quantityRef} type="number" placeholder="14" required /></FormField>
              <FormField label="Issue Date"><Input ref={issueDateRef} type="date" required /></FormField>
              <FormField label="Status">
                <Select ref={statusRef} required>
                  <option value="Pending">Pending</option>
                  <option value="Dispensed">Dispensed</option>
                  <option value="Cancelled">Cancelled</option>
                </Select>
              </FormField>
            </div>
            <SubmitButton>Add Prescription</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
