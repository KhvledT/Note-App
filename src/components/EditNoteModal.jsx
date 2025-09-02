import React, { useEffect, useState } from 'react'

/**
 * Modal dialog for editing a note's title, content, and tags.
 * Supports Ctrl+Enter to save and Esc to close.
 * @param {{
 *  noteId: string,
 *  initialTitle?: string,
 *  initialContent?: string,
 *  initialTags?: string[],
 *  onEdit: (id: string, updated: {title:string, content:string, tags:string[]})=>void,
 *  onClose: ()=>void
 * }} props
 * @returns {JSX.Element}
 */
export default function EditNoteModal({ noteId, initialTitle = '', initialContent = '', initialTags = [], onEdit, onClose }) {
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [tagsInput, setTagsInput] = useState((initialTags || []).join(', '))
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    /**
     * Close on Escape key.
     * @param {KeyboardEvent} e
     */
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  /**
   * Build updated note payload and invoke onEdit with id.
   * @returns {void}
   */
  const handleSave = async () => {
    const tags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)
    setSaving(true)
    try {
      await onEdit(noteId, { title, content, tags })
    } finally {
      setSaving(false)
    }
  }

  /**
   * Keyboard handler: Ctrl+Enter triggers save.
   * @param {React.KeyboardEvent} e
   * @returns {void}
   */
  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault()
      handleSave()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="m-0 text-lg font-semibold text-gray-900">Edit Note</h3>
          <button onClick={onClose} className="rounded p-2 text-gray-500 hover:bg-gray-100">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="grid gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Title</label>
            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full rounded border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            />
            <div className="mt-1 text-right text-xs text-gray-400">{title.length}/100</div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Content</label>
            <textarea
              placeholder="Content"
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full resize-y rounded border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            />
            <div className="mt-1 text-right text-xs text-gray-400">{content.length}/1000</div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-2">
          <span className="text-xs text-gray-500">Ctrl+Enter to save</span>
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="rounded px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" disabled={saving}>Cancel</button>
            <button onClick={handleSave} disabled={saving} className={`rounded px-4 py-2 text-sm font-medium text-white ${saving ? 'bg-green-500 cursor-not-allowed' : 'bg-green-700 hover:bg-green-800'}`}>{saving ? (<><i className="fa-solid fa-spinner fa-spin mr-2"></i>Saving...</>) : 'Save'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}


