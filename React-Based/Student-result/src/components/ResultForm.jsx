
import React, { useState, useEffect } from 'react';

const subjects = ["Mathematics", "Physics", "Chemistry", "English", "Computer"];

const ResultForm = ({ onSubmit, initialData, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    classSection: '',
    marks: subjects.reduce((acc, sub) => ({ ...acc, [sub]: '' }), {})
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.rollNo.trim()) newErrors.rollNo = "Roll Number is required";
    if (!formData.classSection.trim()) newErrors.classSection = "Class is required";
    
    subjects.forEach(sub => {
      const val = formData.marks[sub];
      if (val === '' || isNaN(val) || val < 0 || val > 100) {
        newErrors[sub] = "0-100 required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleMarkChange = (sub, value) => {
    setFormData(prev => ({
      ...prev,
      marks: { ...prev.marks, [sub]: value === '' ? '' : Number(value) }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content glass">
        <button className="close-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        
        <h2 style={{marginBottom: '1.5rem'}} className="gradient-text">
          {initialData ? 'Edit Result' : 'Add New Result'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group-grid">
            <div className="form-group">
              <label>Student Name</label>
              <input 
                type="text" 
                className="input-field" 
                style={{paddingLeft: '1rem'}}
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="Ex: Aarav Sharma"
              />
              {errors.name && <span style={{color:'var(--accent-danger)', fontSize:'0.7rem'}}>{errors.name}</span>}
            </div>
            
            <div className="form-group">
              <label>Roll Number</label>
              <input 
                type="text" 
                className="input-field" 
                style={{paddingLeft: '1rem'}}
                value={formData.rollNo}
                onChange={e => setFormData({...formData, rollNo: e.target.value})}
                placeholder="Ex: STU101"
              />
              {errors.rollNo && <span style={{color:'var(--accent-danger)', fontSize:'0.7rem'}}>{errors.rollNo}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Class / Section</label>
            <input 
              type="text" 
              className="input-field" 
              style={{paddingLeft: '1rem'}}
              value={formData.classSection}
              onChange={e => setFormData({...formData, classSection: e.target.value})}
              placeholder="Ex: 10th - A"
            />
            {errors.classSection && <span style={{color:'var(--accent-danger)', fontSize:'0.7rem'}}>{errors.classSection}</span>}
          </div>

          <div className="marks-section">
            <label style={{fontWeight:800, fontSize:'0.9rem', color:'var(--primary)'}}>SUBJECT WISE MARKS (OUT OF 100)</label>
            <div className="marks-grid">
              {subjects.map(sub => (
                <div className="form-group" key={sub}>
                  <label>{sub}</label>
                  <input 
                    type="number" 
                    className="input-field" 
                    style={{paddingLeft: '1rem'}}
                    value={formData.marks[sub]}
                    onChange={e => handleMarkChange(sub, e.target.value)}
                  />
                  {errors[sub] && <span style={{color:'var(--accent-danger)', fontSize:'0.7rem'}}>{errors[sub]}</span>}
                </div>
              ))}
            </div>
          </div>

          <div style={{marginTop: '2.5rem', display:'flex', gap:'1rem'}}>
            <button type="submit" className="btn-primary" style={{flex: 1, justifyContent:'center'}}>
              {initialData ? 'Update Result' : 'Save Result'}
            </button>
            <button type="button" className="btn-small" onClick={onClose} style={{padding:'0 2rem'}}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResultForm;
