import { Product, ProductionPlan, ConsumptionRecord, VarianceRecord, ReorderPrediction, DashboardStats, ActivityItem } from '@/types'

// Initial mock data for demonstration
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Laptop Dell XPS 15',
    sku: 'LP-DELL-XPS15-001',
    category: 'Electronics',
    description: 'High-performance laptop for professionals',
    currentStock: 45,
    reorderLevel: 20,
    unitPrice: 1299.99,
    unit: 'units',
    supplier: 'Dell Technologies',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-04-20')
  },
  {
    id: '2',
    name: 'Office Chair Ergonomic',
    sku: 'CHR-ERG-001',
    category: 'Furniture',
    description: 'Adjustable ergonomic office chair',
    currentStock: 12,
    reorderLevel: 15,
    unitPrice: 349.99,
    unit: 'units',
    supplier: 'Office Furniture Co',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-04-18')
  },
  {
    id: '3',
    name: 'Wireless Mouse',
    sku: 'MOU-WRL-001',
    category: 'Electronics',
    description: 'Bluetooth wireless mouse',
    currentStock: 89,
    reorderLevel: 50,
    unitPrice: 29.99,
    unit: 'units',
    supplier: 'Tech Accessories Inc',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-04-19')
  }
]

export const mockProductionPlans: ProductionPlan[] = [
  {
    id: '1',
    productId: '1',
    productName: 'Laptop Dell XPS 15',
    plannedQuantity: 100,
    actualQuantity: 95,
    plannedDate: new Date('2024-04-01'),
    actualDate: new Date('2024-04-15'),
    status: 'completed',
    notes: 'Production completed successfully'
  },
  {
    id: '2',
    productId: '2',
    productName: 'Office Chair Ergonomic',
    plannedQuantity: 50,
    plannedDate: new Date('2024-05-01'),
    status: 'pending',
    notes: 'Waiting for materials'
  }
]

export const mockConsumptionRecords: ConsumptionRecord[] = [
  {
    id: '1',
    productId: '1',
    quantity: 5,
    unit: 'units',
    date: new Date('2024-04-20'),
    purpose: 'Sales Order #1234',
    recordedBy: 'John Doe',
    approvedBy: 'Jane Smith'
  },
  {
    id: '2',
    productId: '3',
    quantity: 10,
    unit: 'units',
    date: new Date('2024-04-19'),
    purpose: 'Office Setup',
    recordedBy: 'Mike Johnson'
  }
]

export const mockVarianceRecords: VarianceRecord[] = [
  {
    id: '1',
    productId: '1',
    plannedQuantity: 100,
    actualQuantity: 95,
    variance: -5,
    variancePercentage: -5,
    date: new Date('2024-04-15'),
    reason: 'Material shortage',
    type: 'shortage'
  },
  {
    id: '2',
    productId: '2',
    plannedQuantity: 50,
    actualQuantity: 55,
    variance: 5,
    variancePercentage: 10,
    date: new Date('2024-04-10'),
    reason: 'Efficiency improvements',
    type: 'overage'
  }
]

export const mockReorderPredictions: ReorderPrediction[] = [
  {
    id: '1',
    productId: '2',
    productName: 'Office Chair Ergonomic',
    currentStock: 12,
    reorderLevel: 15,
    daysUntilReorder: 5,
    recommendedOrderQuantity: 25,
    urgency: 'high',
    lastUpdated: new Date('2024-04-20')
  },
  {
    id: '2',
    productId: '1',
    productName: 'Laptop Dell XPS 15',
    currentStock: 45,
    reorderLevel: 20,
    daysUntilReorder: 30,
    recommendedOrderQuantity: 50,
    urgency: 'low',
    lastUpdated: new Date('2024-04-20')
  }
]

export const mockDashboardStats: DashboardStats = {
  totalProducts: mockProducts.length,
  lowStockItems: mockProducts.filter(p => p.currentStock <= p.reorderLevel).length,
  totalInventoryValue: mockProducts.reduce((sum, p) => sum + (p.currentStock * p.unitPrice), 0),
  categories: [...new Set(mockProducts.map(p => p.category))].length,
  reorderNeeded: mockReorderPredictions.filter(r => r.urgency === 'high' || r.urgency === 'critical').length,
  recentActivity: [
    {
      id: '1',
      type: 'product',
      description: 'Added new product: Laptop Dell XPS 15',
      timestamp: new Date('2024-04-20'),
      user: 'Admin'
    },
    {
      id: '2',
      type: 'consumption',
      description: 'Recorded consumption: 5 units of Laptop Dell XPS 15',
      timestamp: new Date('2024-04-20'),
      user: 'John Doe'
    },
    {
      id: '3',
      type: 'production',
      description: 'Completed production plan for Laptop Dell XPS 15',
      timestamp: new Date('2024-04-15'),
      user: 'Jane Smith'
    }
  ]
}

// Data store (in a real app, this would be connected to a backend)
let products = [...mockProducts]
let productionPlans = [...mockProductionPlans]
let consumptionRecords = [...mockConsumptionRecords]
let varianceRecords = [...mockVarianceRecords]
let reorderPredictions = [...mockReorderPredictions]

export const dataStore = {
  get products() { return products },
  get productionPlans() { return productionPlans },
  get consumptionRecords() { return consumptionRecords },
  get varianceRecords() { return varianceRecords },
  get reorderPredictions() { return reorderPredictions },
  
  setProducts: (newProducts: Product[]) => { products = newProducts },
  setProductionPlans: (newPlans: ProductionPlan[]) => { productionPlans = newPlans },
  setConsumptionRecords: (newRecords: ConsumptionRecord[]) => { consumptionRecords = newRecords },
  setVarianceRecords: (newRecords: VarianceRecord[]) => { varianceRecords = newRecords },
  setReorderPredictions: (newPredictions: ReorderPrediction[]) => { reorderPredictions = newPredictions }
}
