import React from 'react'

export default function NoteCard({ note, onDelete, onEdit, isDeleting = false }) {
  const cardBase = `relative group rounded-xl border border-gray-200 bg-white/95 p-4 shadow-sm backdrop-blur transition-all min-h-40 flex flex-col justify-between ${
    note.updated ? 'ring-1 ring-green-100' : ''
  } hover:shadow-lg hover:border-green-200 hover:ring-1 hover:ring-green-100 hover:-translate-y-0.5`

  const showFade = typeof note.content === 'string' && note.content.length > 160
  const createdAtDate = note.createdAt ? new Date(note.createdAt) : null
  const updatedAtDate = note.updatedAt ? new Date(note.updatedAt) : null
  const createdAtText = createdAtDate ? createdAtDate.toLocaleString() : ''
  const createdAtShort = createdAtDate ? createdAtDate.toLocaleDateString() : ''
  const updatedAtText = updatedAtDate ? updatedAtDate.toLocaleString() : ''

  return (
    <div className={cardBase}>
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-green-100 to-emerald-100 text-green-700">
            <i className="fa-solid fa-note-sticky"></i>
          </div>
          <div className="flex flex-col min-w-0">
            <h3 className="m-0 text-base font-semibold text-gray-900 leading-tight truncate" title={note.title || 'Untitled'}>{note.title || 'Untitled'}</h3>
            {createdAtShort && (
              <span className="text-[11px] text-gray-500">Created {createdAtShort}</span>
            )}
          </div>
        </div>
        {createdAtText && (
          <span className="inline-flex items-center gap-1 rounded border border-gray-200 bg-white/80 px-2 py-0.5 text-[11px] text-gray-600 shadow-sm" title={createdAtText}>
            <i className="fa-regular fa-clock"></i>
            {createdAtDate?.toLocaleTimeString()}
          </span>
        )}
      </div>

      <div className="relative">
        <p className="mt-0 whitespace-pre-wrap text-gray-700 text-sm leading-6 max-h-28 overflow-hidden break-words" title={showFade ? '' : note.content}>{note.content}</p>
        {showFade && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent"></div>
        )}
      </div>

      {note.tags && note.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {note.tags.map((t) => (
            <span key={t} className="inline-flex items-center gap-1 rounded-full border border-green-100 bg-green-50 px-2 py-0.5 text-[11px] text-green-700">
              <i className="fa-solid fa-tag"></i>
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-2 pt-2">
        <div className="flex items-center gap-2">
          <button onClick={() => onEdit(note.id)} className="inline-flex items-center rounded-md border border-blue-500 bg-blue-50/40 px-3 py-1.5 text-xs sm:text-sm font-medium text-blue-700 hover:bg-blue-100" aria-label="Edit note">
            <i className="fa-solid fa-pen mr-2"></i>
            Edit
          </button>
        </div>
        <button onClick={() => onDelete(note.id)} disabled={isDeleting} className={`inline-flex items-center rounded-md border px-3 py-1.5 text-xs sm:text-sm font-medium ${isDeleting ? 'border-red-400 text-red-400 cursor-not-allowed' : 'border-red-500 text-red-700 hover:bg-red-100'} bg-red-50/40`} aria-label="Delete note">
          {isDeleting ? (<><i className="fa-solid fa-spinner fa-spin mr-2"></i>Deleting...</>) : (<><i className="fa-solid fa-trash mr-2"></i>Delete</>)}
        </button>
      </div>
    </div>
  )
}


