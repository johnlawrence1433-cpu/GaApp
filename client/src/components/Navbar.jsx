import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>School Clinic Attendance</h1>
      <ul className="nav-links">
        <li><Link to="/">Attendance Log</Link></li>
        <li><Link to="/students">Students</Link></li>
        <li><Link to="/staff">Staff</Link></li>
        <li><Link to="/medications">Medications</Link></li>
        <li><Link to="/prescriptions">Prescriptions</Link></li>
        <li><Link to="/logs">Logs</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
