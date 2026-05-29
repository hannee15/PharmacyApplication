import { createContext, useState, useEffect } from "react";
import { api } from "../services/api";

export const PharmacyContext = createContext();

export const PharmacyProvider = ({ children }) => {
  const [medicines, setMedicines] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [pharmacists, setPharmacists] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [sales, setSales] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load all resources from the backend once, on mount.
  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [
          medicinesData, patientsData, doctorsData, pharmacistsData,
          suppliersData, categoriesData, inventoryData, prescriptionsData, salesData,
        ] = await Promise.all([
          api.medicines.list(),
          api.patients.list(),
          api.doctors.list(),
          api.pharmacists.list(),
          api.suppliers.list(),
          api.categories.list(),
          api.inventory.list(),
          api.prescriptions.list(),
          api.sales.list(),
        ]);

        if (cancelled) return;
        setMedicines(medicinesData);
        setPatients(patientsData);
        setDoctors(doctorsData);
        setPharmacists(pharmacistsData);
        setSuppliers(suppliersData);
        setCategories(categoriesData);
        setInventory(inventoryData);
        setPrescriptions(prescriptionsData);
        setSales(salesData);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => { cancelled = true; };
  }, []);

  // Helpers
  const getCategoryName = (id) => categories.find(c => c.id === id)?.name || "—";
  const getSupplierName = (id) => suppliers.find(s => s.id === id)?.name || "—";
  const getMedicineName = (id) => medicines.find(m => m.id === id)?.name || "—";
  const getPatientName = (id) => { const p = patients.find(p => p.id === id); return p ? `${p.name} ${p.surname}` : "—"; };
  const getDoctorName = (id) => { const d = doctors.find(d => d.id === id); return d ? `${d.name} ${d.surname}` : "—"; };
  const getPharmacistName = (id) => { const ph = pharmacists.find(p => p.id === id); return ph ? `${ph.name} ${ph.surname}` : "—"; };

  // Maps each state setter to its API resource, so the existing
  // addRecord/deleteRecord(setter, records, ...) call sites work unchanged.
  const apiBySetter = new Map([
    [setMedicines, api.medicines],
    [setPatients, api.patients],
    [setDoctors, api.doctors],
    [setPharmacists, api.pharmacists],
    [setSuppliers, api.suppliers],
    [setCategories, api.categories],
    [setInventory, api.inventory],
    [setPrescriptions, api.prescriptions],
    [setSales, api.sales],
  ]);

  // Create via the API, then reflect the saved record (with its real DB id)
  // in local state.
  const addRecord = async (setter, records, newItem) => {
    const resource = apiBySetter.get(setter);
    if (!resource) return;
    try {
      const created = await resource.create(newItem);
      setter([...records, created]);
    } catch (err) {
      setError(err.message);
      alert(`Could not save: ${err.message}`);
    }
  };

  // Delete via the API, then remove from local state.
  const deleteRecord = async (setter, records, id) => {
    const resource = apiBySetter.get(setter);
    if (!resource) return;
    try {
      await resource.remove(id);
      setter(records.filter(r => r.id !== id));
    } catch (err) {
      setError(err.message);
      alert(`Could not delete: ${err.message}`);
    }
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
      loading, error,
    }}>
      {children}
    </PharmacyContext.Provider>
  );
};
