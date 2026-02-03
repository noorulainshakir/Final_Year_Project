import React from 'react';
import { Calendar, CheckCircle } from 'lucide-react';

const StudentAttendance = ({ logs }) => {
  return (
    <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
      <div className="d-flex align-items-center mb-4 text-primary">
        <Calendar className="me-2" />
        <h5 className="fw-bold mb-0">Your Attendance History</h5>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead className="table-light">
            <tr>
              <th className="border-0">DATE</th>
              <th className="border-0">TIME</th>
              <th className="border-0">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, index) => (
              <tr key={index}>
                <td className="fw-bold">{log.date}</td>
                <td className="text-muted">{log.time}</td>
                <td>
                  <span className="badge bg-success-subtle text-success rounded-pill px-3">
                    <CheckCircle size={12} className="me-1" /> {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentAttendance;