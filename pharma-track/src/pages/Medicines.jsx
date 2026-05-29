import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, Select, SubmitButton } from "../components/FormField";

export const Medicines = () => {
  const { medicines, setMedicines, categories, suppliers, getCategoryName, getSupplierName, addRecord, deleteRecord } = useContext(PharmacyContext);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const nameRef = useRef();
  const genericRef = useRef();
  const dosageRef = useRef();
  const strengthRef = useRef();
  const barcodeRef = useRef();
  const priceRef = useRef();
  const manufacturerRef = useRef();
  const categoryRef = useRef();
  const supplierRef = useRef();
  const prescriptionRef = useRef();

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setMedicines, medicines, {
      name: nameRef.current.value,
      genericName: genericRef.current.value,
      dosageForm: dosageRef.current.value,
      strength: strengthRef.current.value,
      barcode: barcodeRef.current.value,
      price: parseFloat(priceRef.current.value),
      manufacturer: manufacturerRef.current.value,
      categoryId: parseInt(categoryRef.current.value),
      supplierId: parseInt(supplierRef.current.value),
      requiresPrescription: prescriptionRef.current.value === "true",
    });
    setShowModal(false);
  };

  const filtered = medicines.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.genericName.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "genericName", label: "Generic Name" },
    { key: "dosageForm", label: "Form" },
    { key: "strength", label: "Strength" },
    { key: "barcode", label: "Barcode" },
    { key: "price", label: "Price", render: (r) => `$${r.price.toFixed(2)}` },
    { key: "manufacturer", label: "Manufacturer" },
    { key: "categoryId", label: "Category", render: (r) => getCategoryName(r.categoryId) },
    { key: "supplierId", label: "Supplier", render: (r) => getSupplierName(r.supplierId) },
    { key: "requiresPrescription", label: "Rx Required", render: (r) => (
      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${r.requiresPrescription ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
        {r.requiresPrescription ? "Yes" : "No"}
      </span>
    )},
  ];

  return (
    <>
      <PageHeader icon="💊" title="Medicines" subtitle="All registered medicines" count={medicines.length}>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
          + Add Medicine
        </button>
      </PageHeader>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name or generic name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full max-w-sm px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 outline-none text-sm"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={filtered} onDelete={(id) => deleteRecord(setMedicines, medicines, id)} />
      </div>

      {showModal && (
        <Modal title="Add Medicine" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Name"><Input ref={nameRef} placeholder="Amoxicillin" required /></FormField>
              <FormField label="Generic Name"><Input ref={genericRef} placeholder="Amoxicillin Trihydrate" required /></FormField>
              <FormField label="Dosage Form"><Input ref={dosageRef} placeholder="Capsule" required /></FormField>
              <FormField label="Strength"><Input ref={strengthRef} placeholder="500mg" required /></FormField>
              <FormField label="Barcode"><Input ref={barcodeRef} placeholder="MED006" required /></FormField>
              <FormField label="Price ($)"><Input ref={priceRef} type="number" step="0.01" placeholder="10.00" required /></FormField>
              <FormField label="Manufacturer"><Input ref={manufacturerRef} placeholder="PharmaCo" required /></FormField>
              <FormField label="Category">
                <Select ref={categoryRef} required>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </Select>
              </FormField>
              <FormField label="Supplier">
                <Select ref={supplierRef} required>
                  {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </Select>
              </FormField>
              <FormField label="Requires Prescription">
                <Select ref={prescriptionRef}>
                  <option value="false">No</option>
                  <option value="true">Yes</option>
                </Select>
              </FormField>
            </div>
            <SubmitButton>Add Medicine</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
