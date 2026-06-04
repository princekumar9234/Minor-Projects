
import React from 'react';

const DeleteModal = ({ onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content glass" style={{maxWidth: '400px', textAlign: 'center'}}>
        <div style={{color:'var(--accent-danger)', marginBottom:'1.5rem'}}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        </div>
        <h2 style={{marginBottom:'0.5rem'}}>Are you sure?</h2>
        <p style={{opacity:0.6, marginBottom:'2rem'}}>This action cannot be undone. The student result will be permanently deleted.</p>
        
        <div style={{display:'flex', gap:'1rem'}}>
          <button className="btn-primary" style={{flex:1, background:'var(--accent-danger)'}} onClick={onConfirm}>
            Yes, Delete
          </button>
          <button className="btn-small" style={{flex:1, justifyContent:'center'}} onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
