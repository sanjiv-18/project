import { motion } from 'framer-motion'
import { Upload, FileText, CheckCircle, AlertTriangle } from 'lucide-react'
import { useState } from 'react'
import { dataStore } from '@/lib/data'
import { UploadModal } from '@/components/UploadModal'
import { Product } from '@/types'

export function DataUpload() {
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const products = dataStore.products

  const handleUploadSuccess = (data: Product[]) => {
    dataStore.setProducts(data)
    setUploadModalOpen(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Data Upload</h1>
          <p className="text-slate-600 mt-2">Upload your inventory data files</p>
        </div>
      </div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 border border-blue-200"
      >
        <div className="text-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-2">
            <Upload className="h-5 w-5 text-white" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-1">Upload Your Dataset</h2>
          <p className="text-slate-600 mb-3 max-w-md mx-auto text-sm">
            Upload your inventory data in CSV or Excel format to automatically populate your dashboard and analytics.
          </p>
          <button
            onClick={() => setUploadModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Upload className="h-4 w-4" />
            Choose File to Upload
          </button>
        </div>
      </motion.div>

      {/* File Format Guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-3 shadow-sm border border-slate-200"
      >
        <h3 className="text-lg font-semibold text-slate-900 mb-2">File Format Requirements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <h4 className="font-medium text-slate-700 mb-2">Required Columns</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>name (Product name)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>sku (Product SKU)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>currentStock (Current inventory)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>reorderLevel (Reorder point)</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-slate-700 mb-2">Optional Columns</h4>
            <ul className="space-y-1 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <span>category (Product category)</span>
              </li>
              <li className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <span>unitPrice (Price per unit)</span>
              </li>
              <li className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <span>unit (Unit of measurement)</span>
              </li>
              <li className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-blue-600" />
                <span>supplier (Supplier name)</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Current Data Status */}
      {products.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-3 shadow-sm border border-slate-200"
        >
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Current Data Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <p className="text-sm font-medium text-green-900">Products Loaded</p>
                <p className="text-xl font-bold text-green-900">{products.length}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-blue-900">Categories</p>
                <p className="text-xl font-bold text-blue-900">
                  {[...new Set(products.map(p => p.category))].length}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-orange-600" />
              <div>
                <p className="text-sm font-medium text-orange-900">Low Stock Items</p>
                <p className="text-xl font-bold text-orange-900">
                  {products.filter(p => p.currentStock <= p.reorderLevel).length}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <UploadModal 
        open={uploadModalOpen} 
        onClose={() => setUploadModalOpen(false)}
        onSuccess={handleUploadSuccess}
      />
    </div>
  )
}
