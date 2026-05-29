import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, SubmitButton } from "../components/FormField";

export const Doctors = () => {
  const { doctors, setDoctors, addRecord, deleteRecord } = useContext(PharmacyContext);
  const [showModal, setShowModal] = useState(false);

  const nameRef = useRef();
  const surnameRef = useRef();
  const specRef = useRef();
  const addressRef = useRef();
  const phoneRef = useRef();
  const emailRef = useRef();
  const licenseRef = useRef();

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setDoctors, doctors, {
      name: nameRef.current.value,
      surname: surnameRef.current.value,
      specialization: specRef.current.value,
      address: addressRef.current.value,
      phone: phoneRef.current.value,
      email: emailRef.current.value,
      licenseNumber: licenseRef.current.value,
    });
    setShowModal(false);
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name", render: (r) => `${r.name} ${r.surname}` },
    { key: "specialization", label: "Specialization" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "address", label: "Address" },
    { key: "licenseNumber", label: "License #" },
  ];

  return (
    <>
      <PageHeader icon="👨‍⚕️" title="Doctors" subtitle="Registered prescribing doctors" count={doctors.length}>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
          + Add Doctor
        </button>
      </PageHeader>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={doctors} onDelete={(id) => deleteRecord(setDoctors, doctors, id)} />
      </div>

      {showModal && (
        <Modal title="Add Doctor" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Name"><Input ref={nameRef} placeholder="Dr. Stefan" required /></FormField>
              <FormField label="Surname"><Input ref={surnameRef} placeholder="Nikolov" required /></FormField>
              <FormField label="Specialization"><Input ref={specRef} placeholder="General Practitioner" required /></FormField>
              <FormField label="Phone"><Input ref={phoneRef} placeholder="070-111-222" required /></FormField>
              <FormField label="Email"><Input ref={emailRef} type="email" placeholder="doctor@clinic.mk" required /></FormField>
              <FormField label="License Number"><Input ref={licenseRef} placeholder="LIC-2024-001" required /></FormField>
            </div>
            <FormField label="Address"><Input ref={addressRef} placeholder="Klinicki Centar, Skopje" required /></FormField>
            <SubmitButton>Add Doctor</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
