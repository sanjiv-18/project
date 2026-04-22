import { motion } from 'framer-motion'
import { FileText, Download, BarChart3, TrendingUp } from 'lucide-react'
import { dataStore } from '@/lib/data'

export function Reports() {
  const products = dataStore.products

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Reports</h1>
          <p className="text-slate-600 mt-2">Generate and export inventory reports</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 card-hover cursor-pointer"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <Download className="h-5 w-5 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Inventory Summary</h3>
          <p className="text-sm text-slate-600 mb-4">Complete overview of your inventory status</p>
          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Generate Report
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 card-hover cursor-pointer"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-green-600 to-green-700">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <Download className="h-5 w-5 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Stock Analysis</h3>
          <p className="text-sm text-slate-600 mb-4">Detailed stock levels and movements</p>
          <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            Generate Report
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 card-hover cursor-pointer"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-600 to-purple-700">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <Download className="h-5 w-5 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Performance Metrics</h3>
          <p className="text-sm text-slate-600 mb-4">KPIs and performance indicators</p>
          <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
            Generate Report
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
      >
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Reports</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-slate-400" />
              <div>
                <p className="text-sm font-medium text-slate-900">Inventory Summary - April 2026</p>
                <p className="text-xs text-slate-500">Generated on April 22, 2026</p>
              </div>
            </div>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Download
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
