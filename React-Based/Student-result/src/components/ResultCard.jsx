
import React from 'react';

const ResultCard = ({ student, onEdit, onDelete, onView }) => {
  const { name, rollNo, classSection, percentage, grade, status } = student;
  
  return (
    <div className="card-perspective">
      <div className="result-card glass" onClick={() => onView(student)}>
        <div className="card-header">
          <div className="student-meta">
            <h3 className="gradient-text">{name}</h3>
            <span>{rollNo} • {classSection}</span>
          </div>
          <div className={`grade-badge ${status === 'Pass' ? 'grade-pass' : 'grade-fail'}`}>
            {grade}
          </div>
        </div>

        <div className="card-content">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end'}}>
            <span className="percentage-label">{percentage.toFixed(1)}%</span>
            <span style={{fontSize:'0.8rem', opacity:0.6, marginBottom:'0.4rem'}}>{status.toUpperCase()}</span>
          </div>
          <div className="progress-container">
            <div 
              className="progress-fill" 
              style={{
                width: `${percentage}%`,
                background: status === 'Pass' 
                  ? 'linear-gradient(90deg, var(--primary), var(--accent-success))' 
                  : 'var(--accent-danger)'
              }}
            ></div>
          </div>
        </div>

        <div className="card-actions" onClick={e => e.stopPropagation()}>
          <button className="btn-small btn-edit" title="Edit" onClick={() => onEdit(student)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button className="btn-small btn-delete" title="Delete" onClick={() => onDelete(student.id)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
          <button className="btn-small" style={{marginLeft:'auto'}} onClick={() => onView(student)}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
