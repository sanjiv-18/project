import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Calendar, 
  Filter,
  Download,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart
} from 'lucide-react'
import { dataStore } from '@/lib/data'
import { VarianceRecord } from '@/types'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell } from 'recharts'

export function VarianceAnalysis() {
  const [selectedPeriod, setSelectedPeriod] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  
  const varianceRecords = dataStore.varianceRecords
  const products = dataStore.products

  // Calculate variance records from production plans and actual consumption
  const calculatedVarianceRecords = useMemo(() => {
    const records: VarianceRecord[] = []
    
    // Generate variance records from production plans
    dataStore.productionPlans.forEach(plan => {
      if (plan.actualQuantity) {
        const variance = plan.actualQuantity - plan.plannedQuantity
        const variancePercentage = (variance / plan.plannedQuantity) * 100
        
        records.push({
          id: `variance-${plan.id}`,
          productId: plan.productId,
          plannedQuantity: plan.plannedQuantity,
          actualQuantity: plan.actualQuantity,
          variance,
          variancePercentage,
          date: plan.actualDate || plan.plannedDate,
          reason: plan.notes,
          type: variance > 0 ? 'overage' : variance < 0 ? 'shortage' : 'exact'
        })
      }
    })
    
    return records
  }, [])

  const allVarianceRecords = [...varianceRecords, ...calculatedVarianceRecords]

  // Filter records based on selected filters
  const filteredRecords = useMemo(() => {
    let filtered = allVarianceRecords
    
    if (selectedPeriod !== 'all') {
      const now = new Date()
      const daysAgo = selectedPeriod === '7d' ? 7 : selectedPeriod === '30d' ? 30 : 90
      const cutoffDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000)
      filtered = filtered.filter(record => record.date >= cutoffDate)
    }
    
    if (selectedType !== 'all') {
      filtered = filtered.filter(record => record.type === selectedType)
    }
    
    return filtered.sort((a, b) => b.date.getTime() - a.date.getTime())
  }, [allVarianceRecords, selectedPeriod, selectedType])

  // Calculate statistics
  const stats = useMemo(() => {
    const totalVariance = filteredRecords.reduce((sum, record) => sum + Math.abs(record.variance), 0)
    const overageCount = filteredRecords.filter(r => r.type === 'overage').length
    const shortageCount = filteredRecords.filter(r => r.type === 'shortage').length
    const exactCount = filteredRecords.filter(r => r.type === 'exact').length
    
    return {
      totalVariance,
      averageVariance: filteredRecords.length > 0 ? totalVariance / filteredRecords.length : 0,
      overageCount,
      shortageCount,
      exactCount,
      varianceRate: filteredRecords.length > 0 ? ((overageCount + shortageCount) / filteredRecords.length) * 100 : 0
    }
  }, [filteredRecords])

  // Chart data
  const varianceTrendData = useMemo(() => {
    const groupedByDate = new Map<string, { planned: number; actual: number }>()
    
    filteredRecords.forEach(record => {
      const dateKey = record.date.toLocaleDateString()
      const existing = groupedByDate.get(dateKey) || { planned: 0, actual: 0 }
      groupedByDate.set(dateKey, {
        planned: existing.planned + record.plannedQuantity,
        actual: existing.actual + record.actualQuantity
      })
    })
    
    return Array.from(groupedByDate.entries())
      .map(([date, data]) => ({
        date: date.substring(0, 6), // Shorten date display
        planned: data.planned,
        actual: data.actual,
        variance: data.actual - data.planned
      }))
      .slice(-10) // Last 10 periods
  }, [filteredRecords])

  const varianceTypeData = [
    { name: 'Overage', value: stats.overageCount, color: '#10b981' },
    { name: 'Shortage', value: stats.shortageCount, color: '#ef4444' },
    { name: 'Exact', value: stats.exactCount, color: '#3b82f6' }
  ]

  const getVarianceIcon = (type: string) => {
    switch (type) {
      case 'overage':
        return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'shortage':
        return <TrendingDown className="h-4 w-4 text-red-600" />
      default:
        return <Minus className="h-4 w-4 text-blue-600" />
    }
  }

  const getVarianceColor = (type: string) => {
    switch (type) {
      case 'overage':
        return 'text-green-600 bg-green-50 border-green-200'
      case 'shortage':
        return 'text-red-600 bg-red-50 border-red-200'
      default:
        return 'text-blue-600 bg-blue-50 border-blue-200'
    }
  }

  const StatCard = ({ title, value, subtitle, icon: Icon, color }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 card-hover"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
          <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Variance Analysis</h1>
          <p className="text-slate-600 mt-2">Analyze planned vs actual production and consumption</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <Download className="h-4 w-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-slate-400" />
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Time</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Types</option>
            <option value="overage">Overage</option>
            <option value="shortage">Shortage</option>
            <option value="exact">Exact</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Variance"
          value={stats.totalVariance.toLocaleString()}
          subtitle="Units across all records"
          icon={BarChart3}
          color="bg-gradient-to-r from-blue-600 to-blue-700"
        />
        <StatCard
          title="Average Variance"
          value={stats.averageVariance.toFixed(1)}
          subtitle="Units per record"
          icon={TrendingUp}
          color="bg-gradient-to-r from-purple-600 to-purple-700"
        />
        <StatCard
          title="Variance Rate"
          value={`${stats.varianceRate.toFixed(1)}%`}
          subtitle="Records with variance"
          icon={AlertTriangle}
          color="bg-gradient-to-r from-orange-600 to-orange-700"
        />
        <StatCard
          title="Total Records"
          value={filteredRecords.length}
          subtitle="Variance records found"
          icon={PieChart}
          color="bg-gradient-to-r from-green-600 to-green-700"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Variance Trend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
        >
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Variance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={varianceTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="planned" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="variance" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Variance Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
        >
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Variance Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPieChart>
              <Pie
                data={varianceTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {varianceTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </RechartsPieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Variance Records Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200"
      >
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Variance Records</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Planned</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actual</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Variance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredRecords.slice(0, 10).map((record) => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      {getVarianceIcon(record.type)}
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {products.find(p => p.id === record.productId)?.name || record.productId}
                        </p>
                        <p className="text-xs text-slate-500">{record.productId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {record.plannedQuantity.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {record.actualQuantity.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getVarianceColor(record.type)}`}>
                      {record.variance > 0 ? '+' : ''}{record.variance.toLocaleString()} ({record.variancePercentage.toFixed(1)}%)
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                    {record.date.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {record.reason || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Profit and Loss Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
      >
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Profit & Loss Analysis</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* P&L Chart */}
          <div>
            <h4 className="text-sm font-medium text-slate-700 mb-3">Monthly Profit & Loss</h4>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={[
                { month: 'Jan', revenue: 45000, costs: 32000, profit: 13000 },
                { month: 'Feb', revenue: 52000, costs: 35000, profit: 17000 },
                { month: 'Mar', revenue: 48000, costs: 33000, profit: 15000 },
                { month: 'Apr', revenue: 61000, costs: 38000, profit: 23000 },
                { month: 'May', revenue: 55000, costs: 36000, profit: 19000 },
                { month: 'Jun', revenue: 67000, costs: 41000, profit: 26000 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                <Line type="monotone" dataKey="costs" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* P&L Summary */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-slate-700">Financial Summary</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-xs font-medium text-green-700">Total Revenue</span>
                </div>
                <p className="text-xl font-bold text-green-900">$328,000</p>
                <p className="text-xs text-green-600 mt-1">+15.3% from last period</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-xs font-medium text-red-700">Total Costs</span>
                </div>
                <p className="text-xl font-bold text-red-900">$215,000</p>
                <p className="text-xs text-red-600 mt-1">+8.7% from last period</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                  <span className="text-xs font-medium text-blue-700">Net Profit</span>
                </div>
                <p className="text-xl font-bold text-blue-900">$113,000</p>
                <p className="text-xs text-blue-600 mt-1">+34.5% from last period</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                  <span className="text-xs font-medium text-purple-700">Profit Margin</span>
                </div>
                <p className="text-xl font-bold text-purple-900">34.5%</p>
                <p className="text-xs text-purple-600 mt-1">+5.2% from last period</p>
              </div>
            </div>

            {/* Variance Impact on Profit */}
            <div className="p-4 bg-orange-50 rounded-lg">
              <h5 className="text-sm font-medium text-orange-700 mb-2">Variance Impact on Profit</h5>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-orange-600">Production Variance Loss:</span>
                  <span className="font-medium text-orange-900">-$8,500</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Efficiency Gains:</span>
                  <span className="font-medium text-green-900">+$3,200</span>
                </div>
                <div className="flex justify-between text-sm font-medium pt-2 border-t border-orange-200">
                  <span className="text-orange-700">Net Impact:</span>
                  <span className="text-orange-900">-$5,300</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200"
      >
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 flex-shrink-0">
              <CheckCircle className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">Production Accuracy</p>
              <p className="text-xs text-slate-600 mt-1">
                {stats.exactCount > 0 
                  ? `${((stats.exactCount / filteredRecords.length) * 100).toFixed(1)}% of production runs hit targets exactly`
                  : 'Focus on improving production planning accuracy'
                }
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 flex-shrink-0">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">Variance Patterns</p>
              <p className="text-xs text-slate-600 mt-1">
                {stats.overageCount > stats.shortageCount 
                  ? 'Tendency to overproduce - review planning parameters'
                  : 'Tendency to underproduce - check resource availability'
                }
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 flex-shrink-0">
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">Optimization Opportunity</p>
              <p className="text-xs text-slate-600 mt-1">
                Average variance of {stats.averageVariance.toFixed(1)} units could be reduced with better forecasting
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
