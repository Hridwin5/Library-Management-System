import React, { useMemo, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export default function EditBook({ books, setBooks }){
  const { id } = useParams()
  const navigate = useNavigate()
  const book = useMemo(()=> books.find(b => String(b.id) === String(id)), [books, id])

  const [title, setTitle] = useState(book?.title || '')
  const [author, setAuthor] = useState(book?.author || '')
  const [year, setYear] = useState(book?.year || '')
  const [category, setCategory] = useState(book?.category || 'Fiction')
  const [cover, setCover] = useState(book?.cover || '/src/assets/covers/cover1.svg')

  const submit = (e)=>{
    e.preventDefault()
    const updated = books.map(b => b.id === book.id ? ({...b, title, author, year, category, cover}) : b)
    setBooks(updated)
    navigate('/books')
  }

  if(!book){
    return <div className="container"><div className="card">Book not found.</div></div>
  }

  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Edit Book</h2>
        <form className="form" onSubmit={submit}>
          <div>
            <label>Title</label>
            <input className="input" value={title} onChange={e=>setTitle(e.target.value)} required />
          </div>
          <div>
            <label>Author</label>
            <input className="input" value={author} onChange={e=>setAuthor(e.target.value)} required />
          </div>
          <div>
            <label>Year</label>
            <input className="input" value={year} onChange={e=>setYear(e.target.value)} required type="number" min="1500" max="2100" />
          </div>
          <div>
            <label>Category</label>
            <select value={category} onChange={e=>setCategory(e.target.value)}>
              <option>Fiction</option>
              <option>Non-fiction</option>
              <option>Science</option>
              <option>Technology</option>
              <option>History</option>
              <option>Comics</option>
            </select>
          </div>
          <div className="full">
            <label>Cover Image</label>
            <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
              {[1,2,3,4,5,6].map(i => (
                <label key={i} style={{cursor:'pointer'}}>
                  <input style={{display:'none'}} type="radio" name="cover" value={`/src/assets/covers/cover${i}.svg`} onChange={(e)=>setCover(e.target.value)} defaultChecked={book.cover.endsWith(`cover${i}.svg`)} />
                  <img src={`/src/assets/covers/cover${i}.svg`} alt={`cover ${i}`} width="72" height="100" style={{borderRadius:10, boxShadow:'var(--shadow)'}} />
                </label>
              ))}
            </div>
          </div>
          <div className="full" style={{display:'flex', gap:10, justifyContent:'flex-end'}}>
            <a className="btn ghost" href="/books">Cancel</a>
            <button className="btn primary" type="submit">Update Book</button>
          </div>
        </form>
      </div>
    </div>
  )
}
