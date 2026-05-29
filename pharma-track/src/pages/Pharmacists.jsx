import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, SubmitButton } from "../components/FormField";

export const Pharmacists = () => {
  const { pharmacists, setPharmacists, addRecord, deleteRecord } = useContext(PharmacyContext);
  const [showModal, setShowModal] = useState(false);

  const nameRef = useRef();
  const surnameRef = useRef();
  const addressRef = useRef();
  const phoneRef = useRef();
  const licenseRef = useRef();
  const hireDateRef = useRef();
  const yearsRef = useRef();

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setPharmacists, pharmacists, {
      name: nameRef.current.value,
      surname: surnameRef.current.value,
      address: addressRef.current.value,
      phone: phoneRef.current.value,
      licenseNumber: licenseRef.current.value,
      hireDate: hireDateRef.current.value,
      yearsExperience: parseInt(yearsRef.current.value),
    });
    setShowModal(false);
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name", render: (r) => `${r.name} ${r.surname}` },
    { key: "phone", label: "Phone" },
    { key: "address", label: "Address" },
    { key: "licenseNumber", label: "License #" },
    { key: "hireDate", label: "Hire Date" },
    { key: "yearsExperience", label: "Experience", render: (r) => `${r.yearsExperience} yrs` },
  ];

  return (
    <>
      <PageHeader icon="🧪" title="Pharmacists" subtitle="Pharmacy staff members" count={pharmacists.length}>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
          + Add Pharmacist
        </button>
      </PageHeader>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={pharmacists} onDelete={(id) => deleteRecord(setPharmacists, pharmacists, id)} />
      </div>

      {showModal && (
        <Modal title="Add Pharmacist" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Name"><Input ref={nameRef} placeholder="Kristina" required /></FormField>
              <FormField label="Surname"><Input ref={surnameRef} placeholder="Blazevska" required /></FormField>
              <FormField label="Phone"><Input ref={phoneRef} placeholder="070-555-666" required /></FormField>
              <FormField label="License Number"><Input ref={licenseRef} placeholder="PH-003" required /></FormField>
              <FormField label="Hire Date"><Input ref={hireDateRef} type="date" required /></FormField>
              <FormField label="Years of Experience"><Input ref={yearsRef} type="number" placeholder="3" required /></FormField>
            </div>
            <FormField label="Address"><Input ref={addressRef} placeholder="ul. Ilinden 22, Skopje" required /></FormField>
            <SubmitButton>Add Pharmacist</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
