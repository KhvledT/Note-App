import React, { useState, useEffect } from 'react'
import { AddNotesApi, DeleteNotesApi, GetNotesApi, UpdateNotesApi } from '../APIs/Api.js'
import NoteCard from '../components/NoteCard.jsx'
import EditNoteModal from '../components/EditNoteModal.jsx'
import Loading from '../components/Loading.jsx'

/**
 * Home page component that manages creating, listing, filtering,
 * sorting, pinning, updating, editing, and deleting notes.
 * returns {JSX.Element}
 */
export default function Home() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [createOpen, setCreateOpen] = useState(false)
  const [error, setError] = useState("")
  const [editNote, setEditNote] = useState(null)
  const [adding, setAdding] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [loading, setLoading] = useState(false)
  
  function clearForm() {
    setTitle('')
    setContent('')
    setError('')
  }
  async function addNote() {
    if(!title.trim() && !content.trim()){
      return
    }
    const data = {
      title: title,
      content: content,
    }
    try{
      setAdding(true)
      const response = await AddNotesApi(data)
      if(response?.data?.msg === 'done'){
        setTitle('')
        setContent('')
        setCreateOpen(false)
        getNotes()
        setError("")
      }else{  
        setError(response)
      }
    } finally {
      setAdding(false)
    }
  }

  async function getNotes() {
    setLoading(true)
    const response = await GetNotesApi()
    if(response?.data?.msg === 'done'){
      setNotes(response?.data?.notes)
    }else{
      setError(response)
    }
    setLoading(false)
  }
  async function onDelete(id) {
    try{
      setDeletingId(id)
      const response = await DeleteNotesApi(id)
      if(response?.data?.msg === 'done'){
        setNotes(notes.filter((n) => n._id !== id))
      }else{
        setError(response)
      }
    } finally {
      setDeletingId(null)
    }
  }
  async function onEdit(id, updated) {
    const response = await UpdateNotesApi(id, updated)
    if(response?.data?.msg === 'done'){
      await getNotes()
      setEditNote(null)
    }else{
      setError(response)
    }
  }
  async function onToggleUpdated(id) {
    setEditNote(notes.find((n) => n._id === id))
  }


  useEffect(() => {
    getNotes()
  }, [])

  const filteredNotes = notes.filter((n) => {
    if (!query.trim()) return true
    const q = query.toLowerCase()
    return (n.title || '').toLowerCase().includes(q) || (n.content || '').toLowerCase().includes(q)
  })

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    const aTime = new Date(a.createdAt).getTime()
    const bTime = new Date(b.createdAt).getTime()
    if (sortBy === 'oldest') return aTime - bTime
    return bTime - aTime // default newest
  })

  return (
    <div>
      <div className="mb-6 grid gap-4">
        <div className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-white shadow">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="m-0 text-2xl font-bold">Welcome back</h1>
              <p className="m-0 text-white/90">Capture your thoughts quickly and keep them organized.</p>
            </div>
            
          </div>
        </div>

        <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-3 top-2.5 text-gray-400"></i>
            <input
              placeholder="Search notes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded border border-gray-300 pl-9 pr-3 py-2 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500">
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-md backdrop-blur ring-1 ring-gray-100">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600/10 text-green-700">
                <i className="fa-solid fa-pen"></i>
              </div>
              <div>
                <h2 className="m-0 text-xl font-semibold text-gray-900">Create a note</h2>
                <p className="m-0 text-xs text-gray-500">Write a clear title and details</p>
              </div>
            </div>
            <button
              type="button"
              aria-expanded={createOpen}
              onClick={() => setCreateOpen((v) => !v)}
              className="inline-flex items-center rounded-lg border border-gray-300 bg-white/70 px-3 py-1.5 text-sm text-gray-700 hover:bg-white"
            >
              <i className={`fa-solid ${createOpen ? 'fa-chevron-up' : 'fa-plus'} mr-2`}></i>
              {createOpen ? 'Close' : 'New note'}
            </button>
          </div>
          {createOpen && (
            <>
          
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">Title</label>
              <div className="relative">
                <i className="fa-regular fa-note-sticky pointer-events-none absolute left-3 top-2.5 text-gray-400"></i>
                <input
                  placeholder="Note title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white/80 pl-9 pr-3 py-2 shadow-sm placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-200 transition-colors"
                />
                <div className="mt-1 text-right text-xs text-gray-400">{title.length}/100</div>
              </div>
            </div>
            {/* Tags input removed per request */}
            <div className="md:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">Content</label>
              <textarea
                placeholder="Write your note..."
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full resize-y rounded-lg border border-gray-300 bg-white/80 px-3 py-2 shadow-sm placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-200 transition-colors"
              />
              <div className="mt-1 text-right text-xs text-gray-400">{content.length}/1000</div>
            </div>
          </div>
          <div className="mt-4 border-t border-gray-100 pt-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button onClick={clearForm} type="button" className="inline-flex items-center rounded-lg border border-gray-300 bg-white/70 px-4 py-2 text-sm text-gray-700 hover:bg-white">
                <i className="fa-solid fa-eraser mr-2"></i>
                Clear
              </button>
              <button
               disabled={!title.trim() && !content.trim() || adding}
               onClick={addNote}
               className={`inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium text-white ${
                  (!title.trim() && !content.trim()) || adding ? 'bg-green-400 cursor-not-allowed' : 'bg-green-700 hover:bg-green-800'
                }`}>
                {adding ? (<><i className="fa-solid fa-spinner fa-spin mr-2"></i>Adding...</>) : (<><i className="fa-solid fa-plus mr-2"></i>Add Note</>)}
              </button>
            </div>
            {error && <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-2 text-center text-sm font-medium text-red-700">{error}</div>}
          </div>
            </>
          )}
        </div>
      </div>
      {loading ? <Loading /> :
      sortedNotes.length === 0 ? 
        <p className="text-gray-500">No notes match your search.</p>
      :
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {sortedNotes.map((n) => (
            <NoteCard
              key={n._id}
              note={{ id: n._id, title: n.title, content: n.content, createdAt: n.createdAt, updatedAt: n.updatedAt, createdBy: n.createdBy }}
              isDeleting={deletingId === n._id}
              onDelete={onDelete}
              onEdit={onToggleUpdated}
              onTogglePin={() => {}}
            />
          ))}
        </div>}
    {editNote && <EditNoteModal
      noteId={editNote._id}
      initialTitle={editNote.title}
      initialContent={editNote.content}
      onEdit={onEdit}
      onClose={() => setEditNote(null)}
    />}
    </div>
  )
}


