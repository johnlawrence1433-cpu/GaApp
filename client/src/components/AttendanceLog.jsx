import React, { useState, useEffect } from 'react';
import api from '../api';

const AttendanceLog = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      const response = await api.get('/logs');
      setLogs(response.data);
    };
    fetchLogs();
  }, []);

  return (
    <div className="container">
      <h2>System Logs / History</h2>
      <table>
        <thead><tr><th>Timestamp</th><th>Student</th><th>Status</th><th>Visit Details</th></tr></thead>
        <tbody>
          {logs.map(log => (
            <tr key={log.log_id}>
              <td>{new Date(log.timestamp).toLocaleString()}</td>
              <td>{log.Student ? `${log.Student.first_name} ${log.Student.last_name}` : 'N/A'}</td>
              <td>{log.status}</td>
              <td>{log.VisitRecord ? `ID: ${log.VisitRecord.visit_id} - ${log.VisitRecord.chief_complaint}` : 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceLog;
