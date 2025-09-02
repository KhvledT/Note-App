import React, { useEffect } from 'react'

export default function ConfirmDialog({ open, title = 'Are you sure?', description = '', confirmText = 'Confirm', cancelText = 'Cancel', onConfirm, onCancel, loading = false }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape' && !loading) onCancel?.()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, loading, onCancel])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 h-screen">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-gray-100">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
            <i className="fa-solid fa-triangle-exclamation"></i>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="m-0 text-lg font-semibold text-gray-900">{title}</h3>
            {description && <p className="mt-1 text-sm text-gray-600 break-words">{description}</p>}
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-2">
          <button onClick={onCancel} disabled={loading} className="rounded-lg border border-gray-300 bg-white/80 px-4 py-2 text-sm text-gray-700 hover:bg-white disabled:cursor-not-allowed">{cancelText}</button>
          <button onClick={onConfirm} disabled={loading} className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${loading ? 'bg-red-500 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'}`}>{loading ? (<><i className="fa-solid fa-spinner fa-spin mr-2"></i>{confirmText}...</>) : (<><i className="fa-solid fa-right-from-bracket mr-2"></i>{confirmText}</>)}</button>
        </div>
      </div>
    </div>
  )
}
