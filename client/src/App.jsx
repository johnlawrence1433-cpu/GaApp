import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import VisitLog from './components/VisitLog';
import StudentList from './components/StudentList';
import StaffList from './components/StaffList';
import MedicationList from './components/MedicationList';
import AttendanceLog from './components/AttendanceLog';
import PrescriptionList from './components/PrescriptionList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="content">
          <Routes>
            <Route path="/" element={<VisitLog />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/staff" element={<StaffList />} />
            <Route path="/medications" element={<MedicationList />} />
            <Route path="/prescriptions" element={<PrescriptionList />} />
            <Route path="/logs" element={<AttendanceLog />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
