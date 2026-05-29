import { useContext, useRef, useState } from "react";
import { PharmacyContext } from "../contexts/PharmacyContext";
import { Table } from "../components/Table";
import { PageHeader } from "../components/PageHeader";
import { Modal } from "../components/Modal";
import { FormField, Input, Select, SubmitButton } from "../components/FormField";

export const Sales = () => {
  const {
    sales, setSales,
    patients, pharmacists, medicines,
    getPatientName, getPharmacistName, getMedicineName,
    addRecord, deleteRecord,
  } = useContext(PharmacyContext);

  const [showModal, setShowModal] = useState(false);
  const [saleItems, setSaleItems] = useState([{ medicineId: "", quantity: 1, unitPrice: 0 }]);

  const patientRef = useRef();
  const pharmacistRef = useRef();
  const saleDateRef = useRef();

  const updateItem = (index, field, value) => {
    const updated = [...saleItems];
    updated[index][field] = value;
    if (field === "medicineId") {
      const med = medicines.find(m => m.id === parseInt(value));
      if (med) updated[index].unitPrice = med.price;
    }
    setSaleItems(updated);
  };

  const addItem = () => setSaleItems([...saleItems, { medicineId: "", quantity: 1, unitPrice: 0 }]);
  const removeItem = (i) => setSaleItems(saleItems.filter((_, idx) => idx !== i));

  const totalAmount = saleItems.reduce((sum, item) => sum + (parseFloat(item.unitPrice) * parseInt(item.quantity || 0)), 0);

  const handleAdd = (e) => {
    e.preventDefault();
    addRecord(setSales, sales, {
      patientId: parseInt(patientRef.current.value),
      pharmacistId: parseInt(pharmacistRef.current.value),
      saleDate: saleDateRef.current.value,
      totalAmount,
      items: saleItems.map(i => ({ medicineId: parseInt(i.medicineId), quantity: parseInt(i.quantity), unitPrice: parseFloat(i.unitPrice) })),
    });
    setSaleItems([{ medicineId: "", quantity: 1, unitPrice: 0 }]);
    setShowModal(false);
  };

  const columns = [
    { key: "id", label: "Sale ID" },
    { key: "patientId", label: "Patient", render: (r) => getPatientName(r.patientId) },
    { key: "pharmacistId", label: "Pharmacist", render: (r) => getPharmacistName(r.pharmacistId) },
    { key: "saleDate", label: "Date" },
    { key: "items", label: "Items", render: (r) => (
      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
        {r.items.length} item{r.items.length !== 1 ? "s" : ""}
      </span>
    )},
    { key: "totalAmount", label: "Total", render: (r) => (
      <span className="font-bold text-emerald-700">${r.totalAmount.toFixed(2)}</span>
    )},
  ];

  const totalRevenue = sales.reduce((sum, s) => sum + s.totalAmount, 0);

  return (
    <>
      <PageHeader icon="🧾" title="Sales" subtitle="Sales transactions & revenue tracking" count={sales.length}>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-slate-500">Total Revenue</p>
            <p className="text-xl font-bold text-emerald-600" style={{ fontFamily: 'Syne, sans-serif' }}>${totalRevenue.toFixed(2)}</p>
          </div>
          <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-emerald-200">
            + New Sale
          </button>
        </div>
      </PageHeader>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <Table columns={columns} data={sales} onDelete={(id) => deleteRecord(setSales, sales, id)} />
      </div>

      {showModal && (
        <Modal title="New Sale" onClose={() => setShowModal(false)}>
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Patient">
                <Select ref={patientRef} required>
                  {patients.map(p => <option key={p.id} value={p.id}>{p.name} {p.surname}</option>)}
                </Select>
              </FormField>
              <FormField label="Pharmacist">
                <Select ref={pharmacistRef} required>
                  {pharmacists.map(ph => <option key={ph.id} value={ph.id}>{ph.name} {ph.surname}</option>)}
                </Select>
              </FormField>
              <FormField label="Sale Date">
                <Input ref={saleDateRef} type="date" required defaultValue={new Date().toISOString().split("T")[0]} />
              </FormField>
            </div>

            {/* Sale Items */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-slate-700">Sale Items</label>
                <button type="button" onClick={addItem} className="text-xs px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors">
                  + Add Item
                </button>
              </div>
              <div className="space-y-2">
                {saleItems.map((item, i) => (
                  <div key={i} className="flex gap-2 items-end">
                    <div className="flex-1">
                      <Select value={item.medicineId} onChange={e => updateItem(i, "medicineId", e.target.value)} required>
                        <option value="">Select medicine...</option>
                        {medicines.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                      </Select>
                    </div>
                    <div className="w-20">
                      <Input type="number" min="1" value={item.quantity} onChange={e => updateItem(i, "quantity", e.target.value)} placeholder="Qty" required />
                    </div>
                    <div className="w-24">
                      <Input type="number" step="0.01" value={item.unitPrice} onChange={e => updateItem(i, "unitPrice", e.target.value)} placeholder="Price" required />
                    </div>
                    {saleItems.length > 1 && (
                      <button type="button" onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600 px-2 py-2.5 text-sm">✕</button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-slate-100">
              <span className="text-sm text-slate-600 font-medium">Total Amount:</span>
              <span className="text-xl font-bold text-emerald-600">${totalAmount.toFixed(2)}</span>
            </div>

            <SubmitButton>Complete Sale</SubmitButton>
          </form>
        </Modal>
      )}
    </>
  );
};
