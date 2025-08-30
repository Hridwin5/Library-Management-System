import React from 'react'
import hero from '../assets/covers/hero.svg'

export default function Home(){
  return (
    <div className="container">
      <div className="header-hero">
        <div>
          <h1>Welcome to <span style={{color:'var(--primary)'}}>LibraManage</span></h1>
          <p>Manage your library collection with a clean, modern interface. Add, edit, and remove books easily.</p>
          <div style={{display:'flex', gap:10, marginTop:12}}>
            <a className="btn primary" href="/books">Browse Books</a>
            <a className="btn accent" href="/add">Add New Book</a>
          </div>
        </div>
        <div className="hero-img">
          <img src={hero} alt="Bookshelf illustration" />
        </div>
      </div>
      <div className="grid" style={{gridTemplateColumns:'repeat(3,1fr)', gap:16}}>
        <div className="stat">
          <div className="num">Fast</div>
          <div className="label">Add / Edit / Delete</div>
        </div>
        <div className="stat">
          <div className="num">Responsive</div>
          <div className="label">Beautiful UI</div>
        </div>
        <div className="stat">
          <div className="num">Router</div>
          <div className="label">Page Navigation</div>
        </div>
      </div>
    </div>
  )
}
