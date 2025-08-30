import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar(){
  return (
    <header className="nav-wrap">
      <div className="container nav">
        <Link to="/" className="brand">
          <span className="logo">📚</span>
          <span className="title">Libra<span className="accent">Manage</span></span>
        </Link>
        <nav className="links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/add">Add Book</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </div>
    </header>
  )
}
