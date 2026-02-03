import React, { useState } from 'react';
import { UserCheck, UserX, Save, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';

const Attendance = () => {
  // Mock data for students
  const [students, setStudents] = useState([
    { id: 1, name: 'Ali Ahmed', room: '101', status: 'Pending' },
    { id: 2, name: 'Zain Malik', room: '102', status: 'Pending' },
    { id: 3, name: 'Sana Khan', room: '201', status: 'Pending' },
    { id: 4, name: 'Hamza Rishi', room: '205', status: 'Pending' },
  ]);

  // Individual Attendance Logic
  const markAttendance = (id, name, newStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
    
    if (newStatus === 'Present') {
      toast.success(`${name} is Present`, { icon: '✅' });
    } else {
      toast.error(`${name} is Absent`, { icon: '❌' });
    }
  };

  // Bulk Submit Logic
  const handleSubmitAll = () => {
    const pending = students.filter(s => s.status === 'Pending').length;
    if (pending > 0) {
      toast.error(`Please mark attendance for all ${pending} students first!`);
    } else {
      const load = toast.loading('Saving to server...');
      setTimeout(() => {
        toast.dismiss(load);
        toast.success('Daily Attendance Sheet Saved Successfully!', {
          duration: 4000,
          style: { border: '1px solid #10B981', padding: '16px', color: '#10B981' }
        });
      }, 1500);
    }
  };

  const resetList = () => {
    setStudents(prev => prev.map(s => ({ ...s, status: 'Pending' })));
    toast('Attendance List Reset', { icon: '🔄' });
  };

  return (
    <div className="card border-0 shadow-sm p-4 rounded-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="fw-bold mb-0">Daily Attendance Register</h5>
          <p className="text-muted small mb-0">Date: {new Date().toLocaleDateString()}</p>
        </div>
        <div className="d-flex gap-2">
          <button onClick={resetList} className="btn btn-outline-secondary btn-sm rounded-pill px-3">
            <RotateCcw size={16} className="me-1" /> Reset
          </button>
          <button onClick={handleSubmitAll} className="btn btn-success btn-sm rounded-pill px-3 shadow-sm">
            <Save size={16} className="me-1" /> Final Submit
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead className="table-light">
            <tr>
              <th className="py-3 border-0">STUDENT NAME</th>
              <th className="py-3 border-0">ROOM NO</th>
              <th className="py-3 border-0">STATUS</th>
              <th className="py-3 border-0 text-center">MARK ACTION</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-bottom">
                <td className="fw-bold">{s.name}</td>
                <td className="text-muted">{s.room}</td>
                <td>
                  <span className={`badge rounded-pill px-3 py-2 ${
                    s.status === 'Present' ? 'bg-success-subtle text-success' : 
                    s.status === 'Absent' ? 'bg-danger-subtle text-danger' : 
                    'bg-light text-secondary'
                  }`}>
                    {s.status}
                  </span>
                </td>
                <td className="text-center">
                  <div className="btn-group shadow-sm rounded-pill overflow-hidden" style={{ border: '1px solid #eee' }}>
                    <button 
                      onClick={() => markAttendance(s.id, s.name, 'Present')}
                      className={`btn btn-sm py-2 px-3 ${s.status === 'Present' ? 'btn-success' : 'btn-white'}`}
                    >
                      <UserCheck size={18} />
                    </button>
                    <button 
                      onClick={() => markAttendance(s.id, s.name, 'Absent')}
                      className={`btn btn-sm py-2 px-3 ${s.status === 'Absent' ? 'btn-danger' : 'btn-white'}`}
                    >
                      <UserX size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;