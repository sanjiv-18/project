import Papa from 'papaparse'
import * as XLSX from 'xlsx'
import { Product, UploadResult } from '@/types'

export interface ParsedProductData {
  name: string
  sku: string
  category: string
  description?: string
  currentStock: number
  reorderLevel: number
  unitPrice: number
  unit: string
  supplier?: string
}

export const parseCSVFile = (file: File): Promise<UploadResult> => {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const products = processParsedData(results.data as any[])
          resolve({
            success: true,
            message: `Successfully parsed ${products.length} products from CSV`,
            data: products
          })
        } catch (error) {
          resolve({
            success: false,
            message: `Error parsing CSV: ${error instanceof Error ? error.message : 'Unknown error'}`,
            errors: results.errors.map(e => e.message)
          })
        }
      },
      error: (error) => {
        resolve({
          success: false,
          message: `CSV parsing error: ${error.message}`,
          errors: [error.message]
        })
      }
    })
  })
}

export const parseExcelFile = (file: File): Promise<UploadResult> => {
  return new Promise((resolve) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: 'array' })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
        
        if (jsonData.length === 0) {
          resolve({
            success: false,
            message: 'Excel file is empty',
            errors: ['No data found in the file']
          })
          return
        }
        
        // Convert array of arrays to array of objects using first row as headers
        const headers = jsonData[0] as string[]
        const rows = jsonData.slice(1).map(row => {
          const obj: any = {}
          headers.forEach((header, index) => {
            obj[header] = (row as any[])[index]
          })
          return obj
        })
        
        const products = processParsedData(rows)
        resolve({
          success: true,
          message: `Successfully parsed ${products.length} products from Excel`,
          data: products
        })
      } catch (error) {
        resolve({
          success: false,
          message: `Error parsing Excel: ${error instanceof Error ? error.message : 'Unknown error'}`,
          errors: [error instanceof Error ? error.message : 'Unknown error']
        })
      }
    }
    
    reader.onerror = () => {
      resolve({
        success: false,
        message: 'Error reading file',
        errors: ['File could not be read']
      })
    }
    
    reader.readAsArrayBuffer(file)
  })
}

const processParsedData = (data: any[]): Product[] => {
  return data.map((row, index) => {
    // Map various possible column names to our standard fields
    const name = row.name || row.Name || row.product_name || row.ProductName || row.product || `Product ${index + 1}`
    const sku = row.sku || row.SKU || row.code || row.Code || `SKU-${index + 1}`
    const category = row.category || row.Category || row.type || row.Type || 'Uncategorized'
    const description = row.description || row.Description || row.desc || row.Desc || ''
    const currentStock = parseInt(row.currentStock || row.current_stock || row.stock || row.Stock || row.quantity || row.Quantity || 0)
    const reorderLevel = parseInt(row.reorderLevel || row.reorder_level || row.reorder || row.Reorder || 10)
    const unitPrice = parseFloat(row.unitPrice || row.unit_price || row.price || row.Price || 0)
    const unit = row.unit || row.Unit || row.units || row.Units || 'units'
    const supplier = row.supplier || row.Supplier || row.vendor || row.Vendor || ''
    
    return {
      id: `product-${Date.now()}-${index}`,
      name: String(name),
      sku: String(sku),
      category: String(category),
      description: String(description),
      currentStock: isNaN(currentStock) ? 0 : currentStock,
      reorderLevel: isNaN(reorderLevel) ? 10 : reorderLevel,
      unitPrice: isNaN(unitPrice) ? 0 : unitPrice,
      unit: String(unit),
      supplier: String(supplier),
      createdAt: new Date(),
      updatedAt: new Date()
    }
  }).filter(product => product.name && product.name !== 'undefined')
}

export const validateFile = (file: File): { valid: boolean; error?: string } => {
  const maxSize = 10 * 1024 * 1024 // 10MB
  const allowedTypes = [
    'text/csv',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/plain'
  ]
  
  if (file.size > maxSize) {
    return { valid: false, error: 'File size must be less than 10MB' }
  }
  
  if (!allowedTypes.includes(file.type) && !file.name.match(/\.(csv|xlsx|xls)$/i)) {
    return { valid: false, error: 'Only CSV and Excel files are allowed' }
  }
  
  return { valid: true }
}
