
import React from 'react';

const SummaryPanel = ({ students }) => {
  const total = students.length;
  const pass = students.filter(s => s.status === 'Pass').length;
  const fail = total - pass;
  const avg = total > 0 
    ? (students.reduce((acc, s) => acc + s.percentage, 0) / total).toFixed(1)
    : 0;
  
  const topper = total > 0 
    ? [...students].sort((a,b) => b.percentage - a.percentage)[0]
    : null;

  return (
    <div className="summary-grid">
      <div className="summary-card glass">
        <span className="summary-label">Total Students</span>
        <span className="summary-value">{total}</span>
      </div>
      
      <div className="summary-card glass">
        <span className="summary-label">Passed / Failed</span>
        <div style={{display:'flex', alignItems:'baseline', gap:'10px'}}>
          <span className="summary-value" style={{color:'var(--accent-success)'}}>{pass}</span>
          <span style={{fontSize:'1.2rem', opacity:0.5}}>/</span>
          <span className="summary-value" style={{color:'var(--accent-danger)'}}>{fail}</span>
        </div>
      </div>

      <div className="summary-card glass">
        <span className="summary-label">Class Average</span>
        <span className="summary-value">{avg}%</span>
        <div className="progress-container" style={{height:'4px'}}>
          <div className="progress-fill" style={{width: `${avg}%`, background:'var(--primary)'}}></div>
        </div>
      </div>

      {topper && (
        <div className="summary-card glass topper-card">
          <span className="summary-label">Class Topper 🏆</span>
          <span className="summary-value" style={{fontSize:'1.5rem'}}>{topper.name}</span>
          <span style={{fontSize:'0.9rem', opacity:0.9}}>{topper.percentage.toFixed(1)}% ({topper.grade})</span>
        </div>
      )}
    </div>
  );
};

export default SummaryPanel;
