import { useContext } from "react"
import { Route, Routes } from "react-router-dom"
import { PharmacyContext } from "./contexts/PharmacyContext"
import { Navigation } from "./Navigation"
import { Dashboard } from "./pages/Dashboard"
import { Medicines } from "./pages/Medicines"
import { Inventory } from "./pages/Inventory"
import { Patients } from "./pages/Patients"
import { Doctors } from "./pages/Doctors"
import { Pharmacists } from "./pages/Pharmacists"
import { Suppliers } from "./pages/Suppliers"
import { Categories } from "./pages/Categories"
import { Prescriptions } from "./pages/Prescriptions"
import { Sales } from "./pages/Sales"

function App() {
  const { loading, error } = useContext(PharmacyContext)

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Navigation />
      <main className="ml-64 flex-1 p-8">
        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            Could not reach the backend API: {error}. Make sure the pharmatrack-backend server is running.
          </div>
        )}
        {loading && (
          <div className="mb-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
            Loading data…
          </div>
        )}
        <Routes>
          <Route element={<Dashboard />} path="/" />
          <Route element={<Medicines />} path="/medicines" />
          <Route element={<Inventory />} path="/inventory" />
          <Route element={<Patients />} path="/patients" />
          <Route element={<Doctors />} path="/doctors" />
          <Route element={<Pharmacists />} path="/pharmacists" />
          <Route element={<Suppliers />} path="/suppliers" />
          <Route element={<Categories />} path="/categories" />
          <Route element={<Prescriptions />} path="/prescriptions" />
          <Route element={<Sales />} path="/sales" />
        </Routes>
      </main>
    </div>
  )
}

export default App
