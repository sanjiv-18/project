import { motion } from 'framer-motion'
import { Bell, AlertTriangle, TrendingUp, Clock } from 'lucide-react'
import { dataStore } from '@/lib/data'

export function ReorderPrediction() {
  const predictions = dataStore.reorderPredictions

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return 'bg-red-50 text-red-600 border-red-200'
      case 'high':
        return 'bg-orange-50 text-orange-600 border-orange-200'
      case 'medium':
        return 'bg-yellow-50 text-yellow-600 border-yellow-200'
      default:
        return 'bg-green-50 text-green-600 border-green-200'
    }
  }

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4" />
      case 'high':
        return <Bell className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Reorder Prediction</h1>
          <p className="text-slate-600 mt-2">AI-powered inventory reorder predictions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Critical Items</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {predictions.filter(p => p.urgency === 'critical').length}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">High Priority</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {predictions.filter(p => p.urgency === 'high').length}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-700">
              <Bell className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Total Predictions</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{predictions.length}</p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Avg. Days to Reorder</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {predictions.length > 0 
                  ? Math.round(predictions.reduce((sum, p) => sum + p.daysUntilReorder, 0) / predictions.length)
                  : 0
                }
              </p>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-600 to-purple-700">
              <Clock className="h-6 w-6 text-white" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Predictions Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200"
      >
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Reorder Predictions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Current Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Reorder Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Days Until Reorder</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Recommended Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Urgency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {predictions.map((prediction) => (
                <tr key={prediction.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-slate-900">{prediction.productName}</div>
                    <div className="text-xs text-slate-500">{prediction.productId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {prediction.currentStock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {prediction.reorderLevel}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {prediction.daysUntilReorder} days
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {prediction.recommendedOrderQuantity} units
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(prediction.urgency)}`}>
                      {getUrgencyIcon(prediction.urgency)}
                      {prediction.urgency}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
