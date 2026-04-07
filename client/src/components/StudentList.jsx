import React, { useState, useEffect } from 'react';
import api from '../api';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    gender: '',
    age: '',
    date_of_birth: '',
    address: '',
    course: '',
    grade_level: '',
    contact_number: ''
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/students/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post('/students', formData);
      }
      fetchStudents();
      setFormData({
        first_name: '',
        last_name: '',
        gender: '',
        age: '',
        date_of_birth: '',
        address: '',
        course: '',
        grade_level: '',
        contact_number: ''
      });
    } catch (error) {
      console.error('Error saving student:', error);
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.student_id);
    setFormData({
      first_name: student.first_name,
      last_name: student.last_name,
      gender: student.gender || '',
      age: student.age || '',
      date_of_birth: student.date_of_birth || '',
      address: student.address || '',
      course: student.course || '',
      grade_level: student.grade_level || '',
      contact_number: student.contact_number || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure? This will delete all attendance records for this student.')) {
      try {
        await api.delete(`/students/${id}`);
        fetchStudents();
      } catch (error) {
        console.error('Error deleting student:', error);
      }
    }
  };

  return (
    <div className="container">
      <h2>Student Directory</h2>
      
      <form onSubmit={handleSubmit} className="mb-4">
        <h4>{editingId ? 'Edit Student' : 'Add New Student'}</h4>
        <div className="grid">
          <input type="text" name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleInputChange} required />
          <input type="text" name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleInputChange} required />
          <select name="gender" value={formData.gender} onChange={handleInputChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleInputChange} />
          <input type="date" name="date_of_birth" placeholder="Date of Birth" value={formData.date_of_birth} onChange={handleInputChange} />
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleInputChange} />
          <input type="text" name="course" placeholder="Course" value={formData.course} onChange={handleInputChange} />
          <input type="text" name="grade_level" placeholder="Grade/Year" value={formData.grade_level} onChange={handleInputChange} />
          <input type="text" name="contact_number" placeholder="Contact Number" value={formData.contact_number} onChange={handleInputChange} />
          <button type="submit">{editingId ? 'Update' : 'Add'} Student</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setFormData({ first_name: '', last_name: '', gender: '', age: '', date_of_birth: '', address: '', course: '', grade_level: '', contact_number: '' }); }} style={{backgroundColor: '#6c757d'}}>Cancel</button>}
        </div>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Age</th>
            <th>DOB</th>
            <th>Address</th>
            <th>Course</th>
            <th>Grade/Year</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.student_id}>
              <td>{student.student_id}</td>
              <td>{student.first_name} {student.last_name}</td>
              <td>{student.gender}</td>
              <td>{student.age}</td>
              <td>{student.date_of_birth}</td>
              <td>{student.address}</td>
              <td>{student.course}</td>
              <td>{student.grade_level}</td>
              <td>{student.contact_number}</td>
              <td>
                <button onClick={() => handleEdit(student)} style={{marginRight: '5px'}}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(student.student_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentList;
