import React from 'react'
import { Link } from 'react-router-dom'
import './BookCard.css'

export default function BookCard({ book, onDelete }){
  return (
    <div className="book-card card">
      <div className="cover">
        <img src={book.cover} alt={book.title} />
      </div>
      <div className="meta">
        <h3 title={book.title}>{book.title}</h3>
        <p className="author">{book.author}</p>
        <div className="row">
          <span className="badge">{book.category}</span>
          <span className="year">{book.year}</span>
        </div>
        <div className="actions">
          <Link className="btn ghost" to={`/edit/${book.id}`}>Edit</Link>
          <button className="btn danger" onClick={() => onDelete(book.id)}>Delete</button>
        </div>
      </div>
    </div>
  )
}
