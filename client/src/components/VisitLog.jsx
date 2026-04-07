import React, { useState, useEffect } from 'react';
import api from '../api';

const VisitLog = () => {
  const [visits, setVisits] = useState([]);
  const [students, setStudents] = useState([]);
  const [staff, setStaff] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);
  
  const initialVisitState = {
    student_id: '',
    staff_id: '',
    visit_date: new Date().toISOString().split('T')[0],
    time_in: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
    chief_complaint: '',
    diagnosis: '',
    treatment: '',
    remarks: ''
  };

  const [newVisit, setNewVisit] = useState(initialVisitState);

  useEffect(() => {
    fetchVisits();
    fetchStudents();
    fetchStaff();
  }, []);

  const fetchVisits = async () => {
    try {
      const response = await api.get('/visits');
      setVisits(response.data);
    } catch (err) {
      console.error('Error fetching visits:', err);
      setError('Could not load visit records.');
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  const fetchStaff = async () => {
    try {
      const response = await api.get('/staff');
      setStaff(response.data);
    } catch (err) {
      console.error('Error fetching staff:', err);
    }
  };

  const handleInputChange = (e) => {
    setNewVisit({ ...newVisit, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (editingId) {
        await api.put(`/visits/${editingId}`, newVisit);
        setEditingId(null);
      } else {
        const response = await api.post('/visits', newVisit);
        console.log('Successfully recorded:', response.data);
      }
      fetchVisits();
      setNewVisit(initialVisitState);
    } catch (err) {
      console.error('Error saving visit:', err);
      setError(err.response?.data?.error || 'Failed to save record. Please try again.');
    }
  };

  const handleEdit = (visit) => {
    setEditingId(visit.visit_id);
    setNewVisit({
      student_id: visit.student_id,
      visit_date: visit.visit_date,
      time_in: visit.time_in || '',
      chief_complaint: visit.chief_complaint,
      diagnosis: visit.diagnosis || '',
      treatment: visit.treatment || '',
      remarks: visit.remarks || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await api.delete(`/visits/${id}`);
        fetchVisits();
      } catch (err) {
        console.error('Error deleting visit:', err);
        setError('Failed to delete record.');
      }
    }
  };

  return (
    <div className="container">
      <h2>Clinic Attendance / Visit Log</h2>

      {error && <div style={{color: 'red', backgroundColor: '#ffd2d2', padding: '10px', borderRadius: '5px', marginBottom: '15px'}}>{error}</div>}

      <form onSubmit={handleSubmit} className="mb-4 form-grid">
        <h4>{editingId ? 'Edit Visit Record' : 'Record New Visit'}</h4>
        <div className="grid">
          <select name="student_id" value={newVisit.student_id} onChange={handleInputChange} required>
            <option value="">Select Student</option>
            {students.map(s => (
              <option key={s.student_id} value={s.student_id}>
                {s.first_name} {s.last_name} (ID: {s.student_id})
              </option>
            ))}
          </select>
          <select name="staff_id" value={newVisit.staff_id} onChange={handleInputChange}>
            <option value="">Select Staff (Optional)</option>
            {staff.map(s => (
              <option key={s.staff_id} value={s.staff_id}>
                {s.first_name} {s.last_name} ({s.role})
              </option>
            ))}
          </select>
          <input type="date" name="visit_date" value={newVisit.visit_date} onChange={handleInputChange} required />
          <input type="time" name="time_in" value={newVisit.time_in} onChange={handleInputChange} required />
          <input type="text" name="chief_complaint" placeholder="Complaint" value={newVisit.chief_complaint} onChange={handleInputChange} required />
          <input type="text" name="diagnosis" placeholder="Diagnosis" value={newVisit.diagnosis} onChange={handleInputChange} />
          <input type="text" name="treatment" placeholder="Treatment" value={newVisit.treatment} onChange={handleInputChange} />
          <input type="text" name="remarks" placeholder="Remarks" value={newVisit.remarks} onChange={handleInputChange} />
        </div>
        <button type="submit" className="mt-2">{editingId ? 'Update' : 'Record'} Visit</button>
        {editingId && <button type="button" onClick={() => { setEditingId(null); setNewVisit(initialVisitState); }} style={{backgroundColor: '#6c757d', marginLeft: '10px'}}>Cancel</button>}
      </form>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            <th>Student Name</th>
            <th>Gender</th>
            <th>Age</th>
            <th>Staff</th>
            <th>Complaint</th>
            <th>Diagnosis</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {visits.length === 0 ? (
            <tr><td colSpan="9" style={{textAlign: 'center'}}>No attendance records found.</td></tr>
          ) : (
            visits.map((visit) => (
              <tr key={visit.visit_id}>
                <td>{visit.visit_date}</td>
                <td>{visit.time_in}</td>
                <td>{visit.Student ? `${visit.Student.first_name} ${visit.Student.last_name}` : 'Unknown'}</td>
                <td>{visit.Student ? visit.Student.gender : 'N/A'}</td>
                <td>{visit.Student ? visit.Student.age : 'N/A'}</td>
                <td>{visit.ClinicStaff ? `${visit.ClinicStaff.first_name} ${visit.ClinicStaff.last_name}` : 'N/A'}</td>
                <td>{visit.chief_complaint}</td>
                <td>{visit.diagnosis}</td>
                <td>
                  <button onClick={() => handleEdit(visit)} style={{marginRight: '5px'}}>Edit</button>
                  <button className="btn-danger" onClick={() => handleDelete(visit.visit_id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default VisitLog;
