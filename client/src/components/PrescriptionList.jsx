import React, { useState, useEffect } from 'react';
import api from '../api';

const PrescriptionList = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [visits, setVisits] = useState([]);
  const [medications, setMedications] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    visit_id: '',
    medication_id: '',
    dosage: '',
    frequency: '',
    duration: ''
  });

  useEffect(() => {
    fetchPrescriptions();
    fetchVisits();
    fetchMedications();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const response = await api.get('/prescriptions');
      setPrescriptions(response.data);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
    }
  };

  const fetchVisits = async () => {
    try {
      const response = await api.get('/visits');
      setVisits(response.data);
    } catch (error) {
      console.error('Error fetching visits:', error);
    }
  };

  const fetchMedications = async () => {
    try {
      const response = await api.get('/medications');
      setMedications(response.data);
    } catch (error) {
      console.error('Error fetching medications:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/prescriptions/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post('/prescriptions', formData);
      }
      fetchPrescriptions();
      setFormData({ visit_id: '', medication_id: '', dosage: '', frequency: '', duration: '' });
    } catch (error) {
      console.error('Error saving prescription:', error);
    }
  };

  const handleEdit = (prescription) => {
    setEditingId(prescription.prescription_id);
    setFormData({
      visit_id: prescription.visit_id,
      medication_id: prescription.medication_id,
      dosage: prescription.dosage || '',
      frequency: prescription.frequency || '',
      duration: prescription.duration || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this prescription?')) {
      try {
        await api.delete(`/prescriptions/${id}`);
        fetchPrescriptions();
      } catch (error) {
        console.error('Error deleting prescription:', error);
      }
    }
  };

  return (
    <div className="container">
      <h2>Prescriptions</h2>
      
      <form onSubmit={handleSubmit} className="mb-4">
        <h4>{editingId ? 'Edit Prescription' : 'Add New Prescription'}</h4>
        <div className="grid">
          <select name="visit_id" value={formData.visit_id} onChange={handleInputChange} required>
            <option value="">Select Visit (Student)</option>
            {visits.map(visit => (
              <option key={visit.visit_id} value={visit.visit_id}>
                {visit.Student ? `${visit.Student.first_name} ${visit.Student.last_name}` : `Visit #${visit.visit_id}`} - {new Date(visit.visit_date).toLocaleDateString()}
              </option>
            ))}
          </select>
          <select name="medication_id" value={formData.medication_id} onChange={handleInputChange} required>
            <option value="">Select Medication</option>
            {medications.map(med => (
              <option key={med.medication_id} value={med.medication_id}>
                {med.name} ({med.type})
              </option>
            ))}
          </select>
          <input type="text" name="dosage" placeholder="Dosage (e.g. 500mg)" value={formData.dosage} onChange={handleInputChange} />
          <input type="text" name="frequency" placeholder="Frequency (e.g. 3x a day)" value={formData.frequency} onChange={handleInputChange} />
          <input type="text" name="duration" placeholder="Duration (e.g. 7 days)" value={formData.duration} onChange={handleInputChange} />
          <button type="submit">{editingId ? 'Update' : 'Add'} Prescription</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ visit_id: '', medication_id: '', dosage: '', frequency: '', duration: '' }); }} style={{backgroundColor: '#6c757d'}}>Cancel</button>}
        </div>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Visit Date</th>
            <th>Medication</th>
            <th>Dosage</th>
            <th>Frequency</th>
            <th>Duration</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.map((p) => (
            <tr key={p.prescription_id}>
              <td>{p.prescription_id}</td>
              <td>{p.VisitRecord && p.VisitRecord.Student ? `${p.VisitRecord.Student.first_name} ${p.VisitRecord.Student.last_name}` : 'N/A'}</td>
              <td>{p.VisitRecord ? new Date(p.VisitRecord.visit_date).toLocaleDateString() : 'N/A'}</td>
              <td>{p.Medication ? p.Medication.name : 'N/A'}</td>
              <td>{p.dosage}</td>
              <td>{p.frequency}</td>
              <td>{p.duration}</td>
              <td>
                <button onClick={() => handleEdit(p)} style={{marginRight: '5px'}}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(p.prescription_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PrescriptionList;
