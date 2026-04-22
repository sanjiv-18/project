import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { Dashboard } from '@/pages/Dashboard'
import { ProductManagement } from '@/pages/ProductManagement'
import { ProductionPlanning } from '@/pages/ProductionPlanning'
import { ActualConsumption } from '@/pages/ActualConsumption'
import { VarianceAnalysis } from '@/pages/VarianceAnalysis'
import { ReorderPrediction } from '@/pages/ReorderPrediction'
import { DataUpload } from '@/pages/DataUpload'
import { Reports } from '@/pages/Reports'
import { Settings } from '@/pages/Settings'
import { Login } from '@/pages/Login'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<ProductManagement />} />
        <Route path="production" element={<ProductionPlanning />} />
        <Route path="consumption" element={<ActualConsumption />} />
        <Route path="variance" element={<VarianceAnalysis />} />
        <Route path="reorder" element={<ReorderPrediction />} />
        <Route path="upload" element={<DataUpload />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default App
