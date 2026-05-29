import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, SubmitButton } from "../components/FormField";

export const Suppliers = () => {
  const { suppliers, setSuppliers, addRecord, deleteRecord } = useContext(PharmacyContext);
  const [showModal, setShowModal] = useState(false);

  const nameRef = useRef();
  const contactRef = useRef();
  const addressRef = useRef();
  const phoneRef = useRef();
  const emailRef = useRef();

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setSuppliers, suppliers, {
      name: nameRef.current.value,
      contactPerson: contactRef.current.value,
      address: addressRef.current.value,
      phone: phoneRef.current.value,
      email: emailRef.current.value,
    });
    setShowModal(false);
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Company Name" },
    { key: "contactPerson", label: "Contact Person" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "address", label: "Address" },
  ];

  return (
    <>
      <PageHeader icon="🏭" title="Suppliers" subtitle="Medicine suppliers & distributors" count={suppliers.length}>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
          + Add Supplier
        </button>
      </PageHeader>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={suppliers} onDelete={(id) => deleteRecord(setSuppliers, suppliers, id)} />
      </div>

      {showModal && (
        <Modal title="Add Supplier" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <FormField label="Company Name"><Input ref={nameRef} placeholder="MedSupply Skopje" required /></FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Contact Person"><Input ref={contactRef} placeholder="Zoran Iliev" required /></FormField>
              <FormField label="Phone"><Input ref={phoneRef} placeholder="02-312-4567" required /></FormField>
              <FormField label="Email"><Input ref={emailRef} type="email" placeholder="info@supplier.mk" required /></FormField>
            </div>
            <FormField label="Address"><Input ref={addressRef} placeholder="Industrijska zona bb, Skopje" required /></FormField>
            <SubmitButton>Add Supplier</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
