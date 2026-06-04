
import React from 'react';

const ResultDetails = ({ student, onClose }) => {
  if (!student) return null;

  const marksEntries = Object.entries(student.marks);
  
  return (
    <div className="modal-overlay">
      <div className="modal-content glass" style={{maxWidth: '700px'}}>
        <button className="close-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        <div style={{textAlign: 'center', marginBottom: '2rem'}}>
          <h2 className="gradient-text" style={{fontSize:'2rem'}}>{student.name}</h2>
          <p style={{opacity: 0.6}}>{student.rollNo} • {student.classSection}</p>
        </div>

        <div className="summary-grid" style={{gridTemplateColumns: '1fr 1fr 1fr', marginBottom: '2rem'}}>
          <div className="summary-card glass" style={{padding:'1rem'}}>
            <span className="summary-label" style={{fontSize:'0.7rem'}}>Total Marks</span>
            <span className="summary-value" style={{fontSize:'1.5rem'}}>{student.total} / 500</span>
          </div>
          <div className="summary-card glass" style={{padding:'1rem'}}>
            <span className="summary-label" style={{fontSize:'0.7rem'}}>Percentage</span>
            <span className="summary-value" style={{fontSize:'1.5rem'}}>{student.percentage.toFixed(1)}%</span>
          </div>
          <div className="summary-card glass" style={{padding:'1rem'}}>
            <span className="summary-label" style={{fontSize:'0.7rem'}}>Final Grade</span>
            <span className={`summary-value ${student.status === 'Pass' ? 'grade-pass' : 'grade-fail'}`} style={{fontSize:'1.5rem', border:'none', background:'none', padding:0}}>
              {student.grade}
            </span>
          </div>
        </div>

        <h3 style={{marginBottom: '1rem', fontSize:'1.1rem'}}>Subject Performance Analysis</h3>
        <div className="chart-container">
          {marksEntries.map(([subject, mark]) => (
            <div key={subject} className="chart-bar-wrapper">
              <div 
                className="chart-bar" 
                style={{ 
                  height: `${mark}%`,
                  background: mark >= 80 ? 'var(--accent-success)' : mark >= 50 ? 'var(--primary)' : 'var(--accent-danger)'
                }}
              >
                <span className="bar-value">{mark}</span>
              </div>
              <span className="chart-label">{subject.substring(0, 4)}..</span>
            </div>
          ))}
        </div>

        <div style={{marginTop: '2rem', display:'flex', gap:'1rem'}}>
          <button className="btn-primary" style={{flex:1, justifyContent:'center'}} onClick={() => window.print()}>
            Download Report (Print)
          </button>
          <button className="btn-small" style={{padding:'0 2rem'}} onClick={onClose}>Close View</button>
        </div>
      </div>
    </div>
  );
};

export default ResultDetails;
