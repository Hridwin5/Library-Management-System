import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AddBook({ books, setBooks }){
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [year, setYear] = useState('')
  const [category, setCategory] = useState('Fiction')
  const [cover, setCover] = useState('/src/assets/covers/cover1.svg')
  const navigate = useNavigate()

  const submit = (e)=>{
    e.preventDefault()
    const id = Date.now()
    setBooks([...books, { id, title, author, year, category, cover }])
    navigate('/books')
  }

  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>Add New Book</h2>
        <form className="form" onSubmit={submit}>
          <div>
            <label>Title</label>
            <input className="input" value={title} onChange={e=>setTitle(e.target.value)} required placeholder="Eg: The Great Gatsby" />
          </div>
          <div>
            <label>Author</label>
            <input className="input" value={author} onChange={e=>setAuthor(e.target.value)} required placeholder="Eg: F. Scott Fitzgerald" />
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
            <label>Cover Image (choose one)</label>
            <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
              {[1,2,3,4,5,6].map(i => (
                <label key={i} style={{cursor:'pointer'}}>
                  <input style={{display:'none'}} type="radio" name="cover" value={`/src/assets/covers/cover${i}.svg`} onChange={(e)=>setCover(e.target.value)} defaultChecked={i===1} />
                  <img src={`/src/assets/covers/cover${i}.svg`} alt={`cover ${i}`} width="72" height="100" style={{borderRadius:10, boxShadow:'var(--shadow)'}} />
                </label>
              ))}
            </div>
          </div>
          <div className="full" style={{display:'flex', gap:10, justifyContent:'flex-end'}}>
            <a className="btn ghost" href="/books">Cancel</a>
            <button className="btn primary" type="submit">Add Book</button>
          </div>
        </form>
      </div>
    </div>
  )
}
