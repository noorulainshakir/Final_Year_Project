import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentAttendance = () => {
  const [attendanceLogs, setAttendanceLogs] = useState([]);

  // 1. Data Load karna (Error se bachne ke liye || [] lagaya hai)
  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem('myAttendance') || '[]');
    setAttendanceLogs(Array.isArray(savedLogs) ? savedLogs : []);
  }, []);

  // 2. Attendance Mark karne ka function
  const markAttendance = () => {
    const today = new Date().toLocaleDateString('en-GB'); // Format: DD/MM/YYYY
    
    const alreadyMarked = attendanceLogs.find(log => log.date === today);
    
    if (alreadyMarked) {
      return toast.error("Today's Attendance is already marked!");
    }

    const newEntry = {
      date: today,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Present'
    };

    const updatedLogs = [newEntry, ...attendanceLogs];
    setAttendanceLogs(updatedLogs);
    localStorage.setItem('myAttendance', JSON.stringify(updatedLogs));
    toast.success("Attendance marked successfully!");
  };

  return (
    <div className="container-fluid p-0">
      {/* Mark Attendance Action Card */}
      <div className="card border-0 shadow-sm rounded-4 mb-4 p-4 bg-white border-start border-primary border-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h5 className="fw-bold mb-1 text-dark">Daily Attendance</h5>
            <p className="text-muted small mb-0">Click the button to mark your presence for today.</p>
          </div>
          <button 
            onClick={markAttendance}
            className="btn btn-primary px-4 py-2 rounded-pill fw-bold shadow-sm d-flex align-items-center gap-2"
          >
            <CheckCircle size={18} /> Mark Present
          </button>
        </div>
      </div>

      {/* History Table Card */}
      <div className="card border-0 shadow-sm rounded-4 bg-white overflow-hidden">
        <div className="card-header bg-transparent border-0 p-4">
          <div className="d-flex align-items-center text-primary">
            <Calendar className="me-2" />
            <h5 className="fw-bold mb-0">Your Attendance History</h5>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="border-0 px-4 py-3 text-muted small">DATE</th>
                <th className="border-0 px-4 py-3 text-muted small">TIME</th>
                <th className="border-0 px-4 py-3 text-muted small">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {attendanceLogs.length > 0 ? (
                attendanceLogs.map((log, index) => (
                  <tr key={index}>
                    <td className="px-4 py-3 fw-bold text-dark">{log.date}</td>
                    <td className="px-4 py-3 text-muted">
                      <Clock size={14} className="me-1" /> {log.time}
                    </td>
                    <td className="px-4 py-3">
                      <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                        <CheckCircle size={12} className="me-1" /> {log.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center py-5 text-muted italic">
                    No attendance marked yet,Please mark your attendance.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;