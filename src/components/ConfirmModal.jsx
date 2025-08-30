import React from 'react'

export default function ConfirmModal({ open, title='Are you sure?', message='This action cannot be undone.', onClose, onConfirm }){
  if(!open) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e)=>e.stopPropagation()}>
        <h3 style={{marginTop:0}}>{title}</h3>
        <p style={{color:'var(--muted)'}}>{message}</p>
        <div className="actions">
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </div>
  )
}
