import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, UserCheck, Utensils, MessageSquare, Bell, LogOut, LayoutDashboard, Calendar, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// Sub-modules
import StudentAttendance from './StudentAttendance';
import Complaints from './Complaints';
import StudentMess from './StudentMess';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  
  // Attendance Log State (Shared with StudentAttendance component)
  const [attendanceLog, setAttendanceLog] = useState([
    { date: '01 Feb 2026', status: 'Present', time: '08:30 AM' },
  ]);

  const navigate = useNavigate();

  // Function to Mark Attendance
  const handleMarkAttendance = () => {
    const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    
    // Check if already marked for today
    const alreadyMarked = attendanceLog.find(log => log.date === today);
    
    if (alreadyMarked) {
      toast.error("You have already marked your attendance for today!");
    } else {
      const newEntry = {
        date: today,
        status: 'Present',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setAttendanceLog([newEntry, ...attendanceLog]);
      toast.success("Attendance marked successfully!", { icon: '📍' });
    }
  };

  const menuItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} /> },
    { name: 'Attendance', icon: <UserCheck size={20} /> },
    { name: 'Mess Menu', icon: <Utensils size={20} /> },
    { name: 'Complaints', icon: <MessageSquare size={20} /> },
  ];

  return (
    <div className="d-flex" style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
      
      {/* SIDEBAR */}
      <div className="text-white p-4 shadow-lg" style={{ width: '280px', backgroundColor: '#1E293B', height: '100vh', position: 'sticky', top: 0 }}>
        <div className="mb-5 text-center border-bottom border-secondary pb-4">
          <h4 className="fw-bold mb-1" style={{ color: '#A5B4FC' }}>STUDENT HUB</h4>
          <span className="badge bg-primary-subtle text-primary small">Wing A - Room 302</span>
        </div>

        <ul className="list-unstyled">
          {menuItems.map((item) => (
            <li 
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`mb-2 p-3 rounded-3 d-flex align-items-center transition-all ${activeTab === item.name ? 'bg-primary text-white shadow' : 'text-secondary opacity-75'}`}
              style={{ cursor: 'pointer' }}
            >
              <span className="me-3">{item.icon}</span>
              <span className="fw-medium">{item.name}</span>
            </li>
          ))}
          <li onClick={() => navigate('/')} className="mt-5 p-3 text-danger d-flex align-items-center" style={{ cursor: 'pointer' }}>
            <LogOut size={20} className="me-3" /> Logout
          </li>
        </ul>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-grow-1 p-5 overflow-auto position-relative">
        <header className="mb-4 d-flex justify-content-between align-items-center">
          <div>
            <h2 className="fw-bold text-dark mb-0">{activeTab}</h2>
            <p className="text-muted small">Welcome back, Student!</p>
          </div>

          {/* NOTIFICATION BUTTON */}
          <div className="position-relative">
            <button 
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="btn bg-white rounded-pill shadow-sm px-3 d-flex align-items-center border-0"
            >
               <Bell size={20} className="text-primary me-2" />
               <span className="small fw-bold">3 Notifications</span>
            </button>

            {/* Notification Dropdown */}
            <AnimatePresence>
              {isNotifOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                  className="position-absolute end-0 mt-2 bg-white shadow-lg rounded-4 p-3" 
                  style={{ width: '300px', zIndex: 1000, border: '1px solid #eee' }}
                >
                  <h6 className="fw-bold border-bottom pb-2">Recent Alerts</h6>
                  <div className="small p-2 hover-bg-light rounded cursor-pointer">📢 Mess timing changed for Dinner.</div>
                  <div className="small p-2 hover-bg-light rounded cursor-pointer border-top">💧 Water supply maintenance at 4 PM.</div>
                  <div className="small p-2 hover-bg-light rounded cursor-pointer border-top text-primary fw-bold">✅ Fee receipt acknowledged.</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            
            {activeTab === 'Overview' && (
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="card border-0 shadow-lg p-4 rounded-4 bg-primary text-white">
                    <h6>Current Room</h6>
                    <h2 className="fw-bold mb-0">Room 302-B</h2>
                    <p className="small opacity-75 mt-2"><CheckCircle size={14} /> All dues are clear</p>
                  </div>
                </div>

                {/* FUNCTIONAL ATTENDANCE BUTTON */}
                <div className="col-md-6">
                  <div className="card border-0 shadow-sm p-4 rounded-4 bg-white h-100 border-start border-4 border-success">
                    <h5 className="fw-bold">Quick Attendance</h5>
                    <p className="text-muted small">Easily mark your daily presence.</p>
                    <button 
                      onClick={handleMarkAttendance}
                      className="btn btn-success w-100 rounded-pill py-2 fw-bold shadow-sm"
                    >
                      Mark Present Today
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Passing state to Attendance Component */}
            {activeTab === 'Attendance' && <StudentAttendance logs={attendanceLog} />}
            {activeTab === 'Mess Menu' && <StudentMess />}
            {activeTab === 'Complaints' && <Complaints />}

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StudentDashboard;