import { Route, Routes } from "react-router-dom"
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
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Navigation />
      <main className="ml-64 flex-1 p-8">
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
