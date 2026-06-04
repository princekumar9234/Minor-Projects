
import React, { useState, useEffect, useMemo } from 'react';
import SummaryPanel from './components/SummaryPanel';
import ResultForm from './components/ResultForm';
import ResultCard from './components/ResultCard';
import ResultDetails from './components/ResultDetails';
import DeleteModal from './components/DeleteModal';

// Initial data if localStorage is empty
const defaultData = [
  { id: 1, name: "Aarav Sharma", rollNo: "STU001", classSection: "10-A", marks: { Mathematics: 95, Physics: 88, Chemistry: 92, English: 85, Computer: 98 }, total: 458, percentage: 91.6, grade: "A+", status: "Pass" },
  { id: 2, name: "Ishita Verma", rollNo: "STU002", classSection: "10-A", marks: { Mathematics: 78, Physics: 82, Chemistry: 75, English: 88, Computer: 80 }, total: 403, percentage: 80.6, grade: "A", status: "Pass" },
  { id: 3, name: "Rohan Gupta", rollNo: "STU003", classSection: "10-B", marks: { Mathematics: 45, Physics: 52, Chemistry: 48, English: 55, Computer: 50 }, total: 250, percentage: 50.0, grade: "D", status: "Pass" },
  { id: 4, name: "Sanya Roy", rollNo: "STU004", classSection: "10-C", marks: { Mathematics: 35, Physics: 40, Chemistry: 38, English: 42, Computer: 45 }, total: 200, percentage: 40.0, grade: "F", status: "Fail" }
];

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('studentResults');
    return saved ? JSON.parse(saved) : defaultData;
  });

  // State for UI controls
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGrade, setFilterGrade] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterClass, setFilterClass] = useState('All');
  const [sortBy, setSortBy] = useState('none');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  // Modals visibility
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('studentResults', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Calculations
  const calculateResult = (studentData) => {
    const markValues = Object.values(studentData.marks);
    const total = markValues.reduce((sum, m) => sum + (Number(m) || 0), 0);
    const percentage = (total / (markValues.length * 100)) * 100;
    
    let grade = 'F';
    let status = 'Fail';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 80) grade = 'A';
    else if (percentage >= 70) grade = 'B';
    else if (percentage >= 60) grade = 'C';
    else if (percentage >= 50) grade = 'D';

    if (percentage >= 50) status = 'Pass';
    return { ...studentData, total, percentage, grade, status };
  };

  // CRUD Handlers
  const handleAddOrUpdate = (studentData) => {
    const processed = calculateResult(studentData);
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...processed, id: s.id } : s));
      setEditingStudent(null);
    } else {
      setStudents([...students, { ...processed, id: Date.now() }]);
    }
    setShowForm(false);
  };

  const handleDelete = () => {
    setStudents(students.filter(s => s.id !== deletingId));
    setDeletingId(null);
  };

  // Filtering & Sorting
  const filteredStudents = useMemo(() => {
    let result = students.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filterGrade !== 'All') result = result.filter(s => s.grade === filterGrade);
    if (filterStatus !== 'All') result = result.filter(s => s.status === filterStatus);
    if (filterClass !== 'All') result = result.filter(s => s.classSection === filterClass);

    if (sortBy === 'percentage') {
      result = [...result].sort((a, b) => b.percentage - a.percentage);
    }

    return result;
  }, [students, searchTerm, filterGrade, filterStatus, filterClass, sortBy]);

  const classSections = ['All', ...new Set(students.map(s => s.classSection))];

  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar glass">
        <h1 className="gradient-text" style={{fontSize:'1.8rem'}}>EduTrack Pro</h1>
        <div className="nav-actions">
          <button className="btn-icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            )}
          </button>
          <button className="btn-primary" onClick={() => { setEditingStudent(null); setShowForm(true); }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Add Result
          </button>
        </div>
      </nav>

      <SummaryPanel students={filteredStudents} />

      {/* Controls */}
      <section className="controls-section">
        <div className="search-filter-row">
          <div className="search-container">
            <svg className="search-icon-abs" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input 
              type="text" 
              placeholder="Search by name or roll number..." 
              className="input-field glass"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <select className="select-field glass" value={filterClass} onChange={e => setFilterClass(e.target.value)}>
            <option value="All">All Classes</option>
            {classSections.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <select className="select-field glass" value={filterGrade} onChange={e => setFilterGrade(e.target.value)}>
            <option value="All">All Grades</option>
            {['A+', 'A', 'B', 'C', 'D', 'F'].map(g => <option key={g} value={g}>Grade {g}</option>)}
          </select>

          <select className="select-field glass" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Pass">Pass</option>
            <option value="Fail">Fail</option>
          </select>

          <select className="select-field glass" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="none">Default Sort</option>
            <option value="percentage">Top Scorer First</option>
          </select>
        </div>
      </section>

      {/* Grid */}
      {filteredStudents.length > 0 ? (
        <div className="result-grid">
          {filteredStudents.map(student => (
            <ResultCard 
              key={student.id} 
              student={student} 
              onEdit={(s) => { setEditingStudent(s); setShowForm(true); }}
              onDelete={(id) => setDeletingId(id)}
              onView={(s) => setViewingStudent(s)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state glass">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="9" y1="15" x2="15" y2="15"></line></svg>
          <h2>No matching results</h2>
          <p>We couldn't find any results matching your search or filter criteria. Try reset filters or adding a new record.</p>
          <button className="btn-primary" style={{marginTop:'1rem'}} onClick={() => { setSearchTerm(''); setFilterGrade('All'); setFilterStatus('All'); setFilterClass('All'); setSortBy('none'); }}>
            Reset All Filters
          </button>
        </div>
      )}

      {/* Modals */}
      {showForm && (
        <ResultForm 
          onSubmit={handleAddOrUpdate} 
          initialData={editingStudent} 
          onClose={() => setShowForm(false)} 
        />
      )}

      {viewingStudent && (
        <ResultDetails 
          student={viewingStudent} 
          onClose={() => setViewingStudent(null)} 
        />
      )}

      {deletingId && (
        <DeleteModal 
          onConfirm={handleDelete} 
          onCancel={() => setDeletingId(null)} 
        />
      )}
    </div>
  );
}

export default App;
