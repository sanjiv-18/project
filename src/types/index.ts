export interface Product {
  id: string
  name: string
  sku: string
  category: string
  description?: string
  currentStock: number
  reorderLevel: number
  unitPrice: number
  unit: string
  supplier?: string
  createdAt: Date
  updatedAt: Date
}

export interface ProductionPlan {
  id: string
  productId: string
  productName: string
  plannedQuantity: number
  actualQuantity?: number
  plannedDate: Date
  actualDate?: Date
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled'
  notes?: string
}

export interface ConsumptionRecord {
  id: string
  productId: string
  quantity: number
  unit: string
  date: Date
  purpose: string
  recordedBy: string
  approvedBy?: string
}

export interface VarianceRecord {
  id: string
  productId: string
  plannedQuantity: number
  actualQuantity: number
  variance: number
  variancePercentage: number
  date: Date
  reason?: string
  type: 'overage' | 'shortage' | 'exact'
}

export interface ReorderPrediction {
  id: string
  productId: string
  productName: string
  currentStock: number
  reorderLevel: number
  daysUntilReorder: number
  recommendedOrderQuantity: number
  urgency: 'low' | 'medium' | 'high' | 'critical'
  lastUpdated: Date
}

export interface UploadResult {
  success: boolean
  message: string
  data?: any[]
  errors?: string[]
}

export interface DashboardStats {
  totalProducts: number
  lowStockItems: number
  totalInventoryValue: number
  categories: number
  reorderNeeded: number
  recentActivity: ActivityItem[]
}

export interface ActivityItem {
  id: string
  type: 'product' | 'consumption' | 'production' | 'upload'
  description: string
  timestamp: Date
  user?: string
}

export interface ChartData {
  name: string
  value: number
  [key: string]: any
}

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'manager' | 'user'
  avatar?: string
}
