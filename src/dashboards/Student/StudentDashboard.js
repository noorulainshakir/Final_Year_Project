import React, { useState, useEffect } from 'react';
import {  AnimatePresence } from 'framer-motion';
import { UserCheck, Utensils, MessageSquare, LogOut, LayoutDashboard, FileText, CreditCard } from 'lucide-react'; 
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// Imports
import StudentAttendance from './StudentAttendance';
import Complaints from './Complaints';
import StudentMess from './StudentMess';
import StudentFees from './StudentFees'; 
import ApplicationForm from '../../components/ApplicationForm'; 

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Apply for Room'); 
  const [appStatus, setAppStatus] = useState('Not Applied'); 
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) { navigate('/login'); return; }
    setUser(currentUser);

    const apps = JSON.parse(localStorage.getItem('hostelApps') || '[]');
    const myApp = apps.find(app => app.email === currentUser.email);

    if (myApp && myApp.status === 'Approved') {
      setAppStatus('Approved');
      setActiveTab('Overview');
    } else if (myApp) {
      setAppStatus(myApp.status);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out");
    navigate('/login');
  };

  const menuItems = appStatus === 'Approved' 
    ? [
        { name: 'Overview', icon: <LayoutDashboard size={20} /> },
        { name: 'Attendance', icon: <UserCheck size={20} /> },
        { name: 'Mess Menu', icon: <Utensils size={20} /> },
        { name: 'Fees', icon: <CreditCard size={20} /> },
        { name: 'Complaints', icon: <MessageSquare size={20} /> },
      ]
    : [{ name: 'Apply for Room', icon: <FileText size={20} /> }];

  return (
    <div className="d-flex bg-light" style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <div className="bg-dark text-white p-4" style={{ width: '280px' }}>
        <h4 className="fw-bold mb-5 text-primary">STUDENT HUB</h4>
        <ul className="list-unstyled">
          {menuItems.map((item) => (
            <li key={item.name} onClick={() => setActiveTab(item.name)} 
                className={`p-3 mb-2 rounded-3 cursor-pointer d-flex align-items-center ${activeTab === item.name ? 'bg-primary' : 'text-secondary'}`}
                style={{ cursor: 'pointer' }}>
              <span className="me-3">{item.icon}</span> {item.name}
            </li>
          ))}
        </ul>
        <button onClick={handleLogout} className="btn btn-link text-danger p-0 mt-5 text-decoration-none fw-bold">
          <LogOut size={20} className="me-2"/> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-5">
        <header className="d-flex justify-content-between align-items-center mb-5 bg-white p-4 rounded-4 shadow-sm">
          <h2 className="fw-bold m-0">{activeTab}</h2>
          <span className={`badge ${appStatus === 'Approved' ? 'bg-success' : 'bg-warning'} p-2 px-3`}>Status: {appStatus}</span>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'Apply for Room' && (
            <div className="row justify-content-center">
              <div className="col-md-6">
                <div className="card border-0 shadow-lg p-5 rounded-5 text-center">
                  <h3 className="fw-bold mb-4">Registration</h3>
                  <ApplicationForm />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Overview' && <div className="card p-5 text-center border-0 shadow-sm"><h3>Welcome back, {user?.name}!</h3></div>}
          {activeTab === 'Attendance' && <StudentAttendance />}
          {activeTab === 'Mess Menu' && <StudentMess />}
          {activeTab === 'Fees' && <StudentFees />}
          {activeTab === 'Complaints' && <Complaints />}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StudentDashboard;