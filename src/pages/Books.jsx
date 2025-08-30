import React, { useMemo, useState } from 'react'
import BookCard from '../components/BookCard'
import ConfirmModal from '../components/ConfirmModal'

export default function Books({ books, setBooks }){
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState(null)

  const categories = useMemo(()=>['all', ...Array.from(new Set(books.map(b=>b.category)))], [books])

  const filtered = books.filter(b=>{
    const matchesQ = (b.title + ' ' + b.author).toLowerCase().includes(q.toLowerCase())
    const matchesCat = category === 'all' || b.category === category
    return matchesQ && matchesCat
  })

  const askDelete = (id)=>{
    setPendingDelete(id)
    setModalOpen(true)
  }
  const confirmDelete = ()=>{
    setBooks(books.filter(b => b.id !== pendingDelete))
    setModalOpen(false)
  }

  return (
    <div className="container">
      <div className="toolbar">
        <div className="search">
          <input className="input" placeholder="Search by title or author..." value={q} onChange={(e)=>setQ(e.target.value)} />
          <span className="kbd">Ctrl + K</span>
        </div>
        <div className="filters">
          <select value={category} onChange={(e)=>setCategory(e.target.value)}>
            {categories.map(c=> <option key={c} value={c}>{c[0].toUpperCase()+c.slice(1)}</option>)}
          </select>
          <a className="btn primary" href="/add">+ Add Book</a>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty">No books found. Try a different search or add a new book.</div>
      ) : (
        <div className="grid cards">
          {filtered.map(book => (
            <BookCard key={book.id} book={book} onDelete={askDelete} />
          ))}
        </div>
      )}

      <ConfirmModal
        open={modalOpen}
        onClose={()=>setModalOpen(false)}
        onConfirm={confirmDelete}
        title="Delete this book?"
        message="This will permanently remove the book from your library."
      />
    </div>
  )
}
