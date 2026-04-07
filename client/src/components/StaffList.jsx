import React, { useState, useEffect } from 'react';
import api from '../api';

const StaffList = () => {
  const [staff, setStaff] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ first_name: '', last_name: '', role: '', contact_number: '' });

  useEffect(() => { fetchStaff(); }, []);

  const fetchStaff = async () => {
    const response = await api.get('/staff');
    setStaff(response.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) await api.put(`/staff/${editingId}`, formData);
    else await api.post('/staff', formData);
    setEditingId(null);
    setFormData({ first_name: '', last_name: '', role: '', contact_number: '' });
    fetchStaff();
  };

  return (
    <div className="container">
      <h2>Clinic Staff</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="grid">
          <input type="text" placeholder="First Name" value={formData.first_name} onChange={e => setFormData({...formData, first_name: e.target.value})} required />
          <input type="text" placeholder="Last Name" value={formData.last_name} onChange={e => setFormData({...formData, last_name: e.target.value})} required />
          <input type="text" placeholder="Role" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} />
          <input type="text" placeholder="Contact" value={formData.contact_number} onChange={e => setFormData({...formData, contact_number: e.target.value})} />
          <button type="submit">{editingId ? 'Update' : 'Add'} Staff</button>
        </div>
      </form>
      <table>
        <thead><tr><th>Name</th><th>Role</th><th>Contact</th><th>Actions</th></tr></thead>
        <tbody>
          {staff.map(s => (
            <tr key={s.staff_id}>
              <td>{s.first_name} {s.last_name}</td>
              <td>{s.role}</td>
              <td>{s.contact_number}</td>
              <td>
                <button onClick={() => { setEditingId(s.staff_id); setFormData(s); }}>Edit</button>
                <button className="btn-danger" onClick={async () => { await api.delete(`/staff/${s.staff_id}`); fetchStaff(); }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StaffList;
