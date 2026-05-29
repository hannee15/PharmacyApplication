import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, SubmitButton } from "../components/FormField";

export const Categories = () => {
  const { categories, setCategories, medicines, addRecord, deleteRecord } = useContext(PharmacyContext);
  const [showModal, setShowModal] = useState(false);

  const nameRef = useRef();
  const descRef = useRef();

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setCategories, categories, {
      name: nameRef.current.value,
      description: descRef.current.value,
    });
    setShowModal(false);
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Category Name" },
    { key: "description", label: "Description" },
    { key: "count", label: "Medicines", render: (r) => {
      const count = medicines.filter(m => m.categoryId === r.id).length;
      return <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">{count}</span>;
    }},
  ];

  return (
    <>
      <PageHeader icon="🗂️" title="Categories" subtitle="Medicine categories & groups" count={categories.length}>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
          + Add Category
        </button>
      </PageHeader>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={categories} onDelete={(id) => deleteRecord(setCategories, categories, id)} />
      </div>

      {showModal && (
        <Modal title="Add Category" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <FormField label="Category Name"><Input ref={nameRef} placeholder="Antibiotics" required /></FormField>
            <FormField label="Description"><Input ref={descRef} placeholder="Medicines that kill or inhibit bacteria" /></FormField>
            <SubmitButton>Add Category</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
