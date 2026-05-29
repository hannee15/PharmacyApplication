import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, Select, SubmitButton } from "../components/FormField";

export const Inventory = () => {
  const { inventory, setInventory, medicines, getMedicineName, addRecord, deleteRecord } = useContext(PharmacyContext);
  const [showModal, setShowModal] = useState(false);

  const medicineRef = useRef();
  const batchRef = useRef();
  const quantityRef = useRef();
  const reorderRef = useRef();
  const expiryRef = useRef();
  const purchaseRef = useRef();
  const sellingRef = useRef();

  const today = new Date();

  const getExpiryStatus = (expiryDate) => {
    const expiry = new Date(expiryDate);
    const diffDays = (expiry - today) / (1000 * 60 * 60 * 24);
    if (diffDays < 0) return { label: "Expired", cls: "bg-red-100 text-red-700" };
    if (diffDays <= 90) return { label: "Expiring Soon", cls: "bg-amber-100 text-amber-700" };
    return { label: "OK", cls: "bg-green-100 text-green-700" };
  };

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setInventory, inventory, {
      medicineId: parseInt(medicineRef.current.value),
      batchNumber: batchRef.current.value,
      quantity: parseInt(quantityRef.current.value),
      reorderLevel: parseInt(reorderRef.current.value),
      expiryDate: expiryRef.current.value,
      purchasePrice: parseFloat(purchaseRef.current.value),
      sellingPrice: parseFloat(sellingRef.current.value),
    });
    setShowModal(false);
  };

  const columns = [
    { key: "id", label: "ID" },
    { key: "medicineId", label: "Medicine", render: (r) => getMedicineName(r.medicineId) },
    { key: "batchNumber", label: "Batch #" },
    { key: "quantity", label: "Qty", render: (r) => (
      <span className={`font-semibold ${r.quantity <= r.reorderLevel ? "text-red-600" : "text-slate-700"}`}>
        {r.quantity}
      </span>
    )},
    { key: "reorderLevel", label: "Reorder Lvl" },
    { key: "expiryDate", label: "Expiry", render: (r) => {
      const s = getExpiryStatus(r.expiryDate);
      return (
        <div className="flex items-center gap-2">
          <span>{r.expiryDate}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${s.cls}`}>{s.label}</span>
        </div>
      );
    }},
    { key: "purchasePrice", label: "Buy Price", render: (r) => `$${r.purchasePrice.toFixed(2)}` },
    { key: "sellingPrice", label: "Sell Price", render: (r) => `$${r.sellingPrice.toFixed(2)}` },
    { key: "margin", label: "Margin", render: (r) => {
      const margin = ((r.sellingPrice - r.purchasePrice) / r.purchasePrice * 100).toFixed(0);
      return <span className="text-emerald-600 font-semibold">{margin}%</span>;
    }},
  ];

  return (
    <>
      <PageHeader icon="📦" title="Inventory" subtitle="Stock levels, batch tracking & expiry dates" count={inventory.length}>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
          + Add Inventory Record
        </button>
      </PageHeader>

      {/* Alert bar */}
      {inventory.some(i => i.quantity <= i.reorderLevel) && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 font-medium flex items-center gap-2">
          ⚠️ Some items are at or below reorder level. Please restock soon.
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={inventory} onDelete={(id) => deleteRecord(setInventory, inventory, id)} />
      </div>

      {showModal && (
        <Modal title="Add Inventory Record" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Medicine">
                <Select ref={medicineRef} required>
                  {medicines.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </Select>
              </FormField>
              <FormField label="Batch Number"><Input ref={batchRef} placeholder="BATCH-X001" required /></FormField>
              <FormField label="Quantity"><Input ref={quantityRef} type="number" placeholder="100" required /></FormField>
              <FormField label="Reorder Level"><Input ref={reorderRef} type="number" placeholder="20" required /></FormField>
              <FormField label="Expiry Date"><Input ref={expiryRef} type="date" required /></FormField>
              <FormField label="Purchase Price ($)"><Input ref={purchaseRef} type="number" step="0.01" placeholder="5.00" required /></FormField>
              <FormField label="Selling Price ($)"><Input ref={sellingRef} type="number" step="0.01" placeholder="9.99" required /></FormField>
            </div>
            <SubmitButton>Add Record</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
