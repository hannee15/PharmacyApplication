import { useContext } from "react";
import { Link } from "react-router-dom";
import { PharmacyContext } from "../contexts/PharmacyContext";

const StatCard = ({ icon, label, value, to, color }) => (
  <Link to={to} className={`group bg-white rounded-2xl p-6 border border-slate-200 hover:border-${color}-300 hover:shadow-lg hover:shadow-${color}-100 transition-all duration-200`}>
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 rounded-xl bg-${color}-100 text-${color}-600 flex items-center justify-center text-xl`}>
        {icon}
      </div>
      <span className="text-xs text-slate-400 group-hover:text-slate-600 transition-colors">View →</span>
    </div>
    <p className="text-3xl font-bold text-slate-900 mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>{value}</p>
    <p className="text-sm text-slate-500">{label}</p>
  </Link>
);

export const Dashboard = () => {
  const { medicines, patients, doctors, pharmacists, suppliers, inventory, prescriptions, sales, categories } = useContext(PharmacyContext);

  const today = new Date();
  const lowStock = inventory.filter(i => i.quantity <= i.reorderLevel);
  const expiringSoon = inventory.filter(i => {
    const expiry = new Date(i.expiryDate);
    const diffDays = (expiry - today) / (1000 * 60 * 60 * 24);
    return diffDays <= 90 && diffDays > 0;
  });

  const totalRevenue = sales.reduce((sum, s) => sum + s.totalAmount, 0);

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
          Dashboard
        </h1>
        <p className="text-slate-500 text-sm">Welcome to PharmaTrack — your centralized pharmacy management system.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon="💊" label="Medicines" value={medicines.length} to="/medicines" color="emerald" />
        <StatCard icon="📦" label="Inventory Records" value={inventory.length} to="/inventory" color="blue" />
        <StatCard icon="🧑‍⚕️" label="Patients" value={patients.length} to="/patients" color="violet" />
        <StatCard icon="🧾" label="Sales" value={sales.length} to="/sales" color="amber" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard icon="👨‍⚕️" label="Doctors" value={doctors.length} to="/doctors" color="sky" />
        <StatCard icon="🧪" label="Pharmacists" value={pharmacists.length} to="/pharmacists" color="rose" />
        <StatCard icon="🏭" label="Suppliers" value={suppliers.length} to="/suppliers" color="orange" />
        <StatCard icon="📋" label="Prescriptions" value={prescriptions.length} to="/prescriptions" color="teal" />
      </div>

      {/* Alerts + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Low Stock Alert */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">⚠️</span>
            <h2 className="font-bold text-slate-800" style={{ fontFamily: 'Syne, sans-serif' }}>Low Stock Alerts</h2>
            {lowStock.length > 0 && (
              <span className="ml-auto px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded-full">{lowStock.length}</span>
            )}
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-slate-400">All stock levels are healthy ✓</p>
          ) : (
            <ul className="space-y-2">
              {lowStock.map(item => (
                <li key={item.id} className="flex justify-between text-sm p-2 bg-red-50 rounded-lg">
                  <span className="font-medium text-slate-700">Batch {item.batchNumber}</span>
                  <span className="text-red-600 font-bold">{item.quantity} left</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Expiring Soon */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">📅</span>
            <h2 className="font-bold text-slate-800" style={{ fontFamily: 'Syne, sans-serif' }}>Expiring Soon</h2>
            {expiringSoon.length > 0 && (
              <span className="ml-auto px-2 py-0.5 bg-amber-100 text-amber-600 text-xs font-bold rounded-full">{expiringSoon.length}</span>
            )}
          </div>
          {expiringSoon.length === 0 ? (
            <p className="text-sm text-slate-400">No items expiring within 90 days ✓</p>
          ) : (
            <ul className="space-y-2">
              {expiringSoon.map(item => (
                <li key={item.id} className="flex justify-between text-sm p-2 bg-amber-50 rounded-lg">
                  <span className="font-medium text-slate-700">Batch {item.batchNumber}</span>
                  <span className="text-amber-600 font-semibold">{item.expiryDate}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Revenue Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">💰</span>
            <h2 className="font-bold text-slate-800" style={{ fontFamily: 'Syne, sans-serif' }}>Revenue Summary</h2>
          </div>
          <p className="text-3xl font-bold text-emerald-600 mb-1" style={{ fontFamily: 'Syne, sans-serif' }}>
            ${totalRevenue.toFixed(2)}
          </p>
          <p className="text-sm text-slate-500 mb-4">Total from {sales.length} sale{sales.length !== 1 ? "s" : ""}</p>
          <div className="space-y-2">
            {sales.slice(-3).reverse().map(sale => (
              <div key={sale.id} className="flex justify-between text-sm p-2 bg-emerald-50 rounded-lg">
                <span className="text-slate-600">Sale #{sale.id} — {sale.saleDate}</span>
                <span className="text-emerald-700 font-semibold">${sale.totalAmount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
