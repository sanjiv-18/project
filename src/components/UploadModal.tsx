import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { parseCSVFile, parseExcelFile, validateFile } from '@/utils/fileParser'
import { Product, UploadResult } from '@/types'
import toast from 'react-hot-toast'

interface UploadModalProps {
  open: boolean
  onClose: () => void
  onSuccess: (data: Product[]) => void
}

export function UploadModal({ open, onClose, onSuccess }: UploadModalProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null)
  const [dragActive, setDragActive] = useState(false)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return

    const file = acceptedFiles[0]
    const validation = validateFile(file)

    if (!validation.valid) {
      toast.error(validation.error)
      return
    }

    setIsUploading(true)
    setUploadResult(null)

    try {
      let result: UploadResult

      if (file.name.toLowerCase().endsWith('.csv')) {
        result = await parseCSVFile(file)
      } else if (file.name.toLowerCase().match(/\.(xlsx|xls)$/)) {
        result = await parseExcelFile(file)
      } else {
        throw new Error('Unsupported file format')
      }

      setUploadResult(result)

      if (result.success && result.data) {
        toast.success(`Successfully uploaded ${result.data.length} products`)
        onSuccess(result.data as Product[])
      } else {
        toast.error(result.message)
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Upload failed'
      toast.error(errorMessage)
      setUploadResult({
        success: false,
        message: errorMessage,
        errors: [errorMessage]
      })
    } finally {
      setIsUploading(false)
    }
  }, [onSuccess])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    multiple: false,
    disabled: isUploading
  })

  const handleClose = () => {
    setUploadResult(null)
    onClose()
  }

  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600">
                <Upload className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Upload Dataset</h2>
                <p className="text-sm text-slate-500">Import your inventory data</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {!uploadResult ? (
              <div
                {...getRootProps()}
                className={cn(
                  "relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200",
                  isDragActive
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-300 hover:border-slate-400 hover:bg-slate-50",
                  isUploading && "cursor-not-allowed opacity-50"
                )}
              >
                <input {...getInputProps()} />
                
                {isUploading ? (
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
                    <p className="text-lg font-medium text-slate-700">Processing file...</p>
                    <p className="text-sm text-slate-500">Please wait while we parse your data</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className={cn(
                      "flex h-16 w-16 items-center justify-center rounded-full transition-colors",
                      isDragActive ? "bg-blue-100" : "bg-slate-100"
                    )}>
                      <Upload className={cn(
                        "h-8 w-8 transition-colors",
                        isDragActive ? "text-blue-600" : "text-slate-400"
                      )} />
                    </div>
                    <div>
                      <p className="text-lg font-medium text-slate-700">
                        {isDragActive ? 'Drop your file here' : 'Drop your file here, or click to browse'}
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        Supports CSV and Excel files (CSV, XLS, XLSX)
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <div className="flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        <span>Max 10MB</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        <span>Auto-detect format</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {uploadResult.success ? (
                  <div className="flex flex-col items-center gap-4 p-6 bg-green-50 rounded-xl">
                    <CheckCircle className="h-12 w-12 text-green-600" />
                    <div className="text-center">
                      <p className="text-lg font-semibold text-green-900">Upload Successful!</p>
                      <p className="text-sm text-green-700 mt-1">{uploadResult.message}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4 p-6 bg-red-50 rounded-xl">
                    <AlertCircle className="h-12 w-12 text-red-600" />
                    <div className="text-center">
                      <p className="text-lg font-semibold text-red-900">Upload Failed</p>
                      <p className="text-sm text-red-700 mt-1">{uploadResult.message}</p>
                      {uploadResult.errors && uploadResult.errors.length > 0 && (
                        <div className="mt-3 text-xs text-red-600">
                          {uploadResult.errors.map((error, index) => (
                            <p key={index}>Error: {error}</p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                <button
                  onClick={() => setUploadResult(null)}
                  className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-colors"
                >
                  Upload Another File
                </button>
              </div>
            )}

            {/* File format info */}
            {!uploadResult && !isUploading && (
              <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                <p className="text-sm font-medium text-slate-700 mb-2">Expected columns:</p>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
                  <div>name (required)</div>
                  <div>sku (required)</div>
                  <div>category</div>
                  <div>currentStock</div>
                  <div>reorderLevel</div>
                  <div>unitPrice</div>
                  <div>unit</div>
                  <div>supplier</div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ')
}
