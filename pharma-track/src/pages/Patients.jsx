import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, Select, SubmitButton } from "../components/FormField";

export const Patients = () => {
  const { patients, setPatients, addRecord, deleteRecord } = useContext(PharmacyContext);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const nameRef = useRef();
  const surnameRef = useRef();
  const addressRef = useRef();
  const phoneRef = useRef();
  const dobRef = useRef();
  const genderRef = useRef();
  const allergiesRef = useRef();

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setPatients, patients, {
      name: nameRef.current.value,
      surname: surnameRef.current.value,
      address: addressRef.current.value,
      phone: phoneRef.current.value,
      dob: dobRef.current.value,
      gender: genderRef.current.value,
      allergies: allergiesRef.current.value || "None",
    });
    setShowModal(false);
  };

  const filtered = patients.filter(p =>
    `${p.name} ${p.surname}`.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  );

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name", render: (r) => `${r.name} ${r.surname}` },
    { key: "dob", label: "Date of Birth" },
    { key: "gender", label: "Gender" },
    { key: "phone", label: "Phone" },
    { key: "address", label: "Address" },
    { key: "allergies", label: "Allergies", render: (r) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${r.allergies === "None" ? "bg-slate-100 text-slate-500" : "bg-red-100 text-red-600"}`}>
        {r.allergies}
      </span>
    )},
  ];

  return (
    <>
      <PageHeader icon="🧑‍⚕️" title="Patients" subtitle="Registered patients" count={patients.length}>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
          + Add Patient
        </button>
      </PageHeader>

      <div className="mb-4">
        <input type="text" placeholder="Search by name or phone..." value={search} onChange={e => setSearch(e.target.value)}
          className="w-full max-w-sm px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 outline-none text-sm" />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={filtered} onDelete={(id) => deleteRecord(setPatients, patients, id)} />
      </div>

      {showModal && (
        <Modal title="Add Patient" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Name"><Input ref={nameRef} placeholder="Ana" required /></FormField>
              <FormField label="Surname"><Input ref={surnameRef} placeholder="Kovachevska" required /></FormField>
              <FormField label="Phone"><Input ref={phoneRef} placeholder="070-123-456" required /></FormField>
              <FormField label="Date of Birth"><Input ref={dobRef} type="date" required /></FormField>
              <FormField label="Gender">
                <Select ref={genderRef} required>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </Select>
              </FormField>
              <FormField label="Allergies"><Input ref={allergiesRef} placeholder="None" /></FormField>
            </div>
            <FormField label="Address"><Input ref={addressRef} placeholder="ul. Partizanska 12, Skopje" required /></FormField>
            <SubmitButton>Add Patient</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
