import React, { useState, useEffect } from 'react';
import api from '../api';

const MedicationList = () => {
  const [meds, setMeds] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', stock_quantity: 0 });

  useEffect(() => { fetchMeds(); }, []);

  const fetchMeds = async () => {
    const response = await api.get('/medications');
    setMeds(response.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/medications', formData);
    setFormData({ name: '', description: '', stock_quantity: 0 });
    fetchMeds();
  };

  return (
    <div className="container">
      <h2>Medication Inventory</h2>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="grid">
          <input type="text" placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
          <input type="text" placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
          <input type="number" placeholder="Stock" value={formData.stock_quantity} onChange={e => setFormData({...formData, stock_quantity: e.target.value})} />
          <button type="submit">Add Medication</button>
        </div>
      </form>
      <table>
        <thead><tr><th>Name</th><th>Description</th><th>Stock</th></tr></thead>
        <tbody>
          {meds.map(m => (
            <tr key={m.medication_id}>
              <td>{m.name}</td>
              <td>{m.description}</td>
              <td>{m.stock_quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MedicationList;
