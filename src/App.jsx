import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Books from './pages/Books'
import AddBook from './pages/AddBook'
import EditBook from './pages/EditBook'
import About from './pages/About'
import './App.css'

import cover1 from './assets/covers/cover1.svg'
import cover2 from './assets/covers/cover2.svg'
import cover3 from './assets/covers/cover3.svg'
import cover4 from './assets/covers/cover4.svg'
import cover5 from './assets/covers/cover5.svg'
import cover6 from './assets/covers/cover6.svg'

const initialBooks = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', year: 2008, category: 'Technology', cover: cover1 },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', year: 2018, category: 'Non-fiction', cover: cover2 },
  { id: 3, title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', year: 2011, category: 'Science', cover: cover3 },
  { id: 4, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', year: 1999, category: 'Technology', cover: cover4 },
  { id: 5, title: 'Sapiens', author: 'Yuval Noah Harari', year: 2011, category: 'History', cover: cover5 },
  { id: 6, title: 'Watchmen', author: 'Alan Moore', year: 1987, category: 'Comics', cover: cover6 },
]

export default function App(){
  const [books, setBooks] = useState(()=>{
    const saved = localStorage.getItem('books')
    return saved ? JSON.parse(saved) : initialBooks
  })

  useEffect(()=>{
    localStorage.setItem('books', JSON.stringify(books))
  }, [books])

  return (
    <div className="app">
      <Navbar />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books books={books} setBooks={setBooks} />} />
          <Route path="/add" element={<AddBook books={books} setBooks={setBooks} />} />
          <Route path="/edit/:id" element={<EditBook books={books} setBooks={setBooks} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <footer className="container" style={{paddingTop:0, paddingBottom:24}}>
        <div className="card" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <span>© 2025 LibraManage</span>
          <span style={{color:'var(--muted)'}}>Made with React + Vite</span>
        </div>
      </footer>
    </div>
  )
}
