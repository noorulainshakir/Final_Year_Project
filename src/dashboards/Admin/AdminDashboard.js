import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, CreditCard, AlertTriangle, LayoutDashboard, 
  LogOut, MessageCircleCode, Trash2, CheckCircle, Bell 
} from 'lucide-react';
import toast from 'react-hot-toast';

// Sub-modules imports
import Management from './Management';
import FeeModule from './FeeModule';
import PriorityAlerts from './PriorityAlerts';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // Complaints State: Taake Admin inhein delete/solve kar sakay
  const [complaints, setComplaints] = useState([
    { id: 1, room: '102', issue: 'AC is not cooling properly', student: 'Ali', status: 'Pending' },
    { id: 2, room: '305', issue: 'Water leakage in washroom', student: 'Zain', status: 'Pending' },
    { id: 3, room: '210', issue: 'Wi-Fi router not working', student: 'Sana', status: 'In Progress' }
  ]);

  // System Live Status Timer
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDeleteComplaint = (id, room) => {
    setComplaints(complaints.filter(c => c.id !== id));
    toast.success(`Complaint from Room ${room} resolved!`, {
      style: { borderRadius: '10px', background: '#10B981', color: '#fff' }
    });
  };

  const handleLogout = () => {
    toast.error("Logging out...");
    // Future: navigate('/')
  };

  return (
    <div className="d-flex" style={{ backgroundColor: '#F8FAFC', minHeight: '100vh' }}>
      
      {/* --- SIDEBAR --- */}
      <div className="text-white p-4 shadow-lg" style={{ width: '280px', backgroundColor: '#0F172A', height: '100vh', position: 'sticky', top: 0 }}>
        <div className="mb-5 text-center border-bottom border-secondary pb-4">
          <h4 className="fw-bold tracking-tight mb-1" style={{ color: '#818CF8' }}>ADMIN PORTAL</h4>
          <span className="badge bg-primary-subtle text-primary x-small">SUPER ADMIN</span>
        </div>

        <ul className="list-unstyled">
          {[
            { id: 'Overview', icon: <LayoutDashboard size={20} /> },
            { id: 'Management', icon: <Users size={20} /> },
            { id: 'Fee Collection', icon: <CreditCard size={20} /> },
            { id: 'Complaints', icon: <Bell size={20} /> },
            { id: 'High Priority', icon: <AlertTriangle size={20} /> }
          ].map((item) => (
            <li 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`mb-2 p-3 rounded-3 d-flex align-items-center transition-all ${activeTab === item.id ? 'bg-primary text-white shadow' : 'text-secondary opacity-75'}`}
              style={{ cursor: 'pointer' }}
            >
              <span className="me-3">{item.icon}</span>
              <span className="fw-medium">{item.id}</span>
            </li>
          ))}
          
          <li onClick={handleLogout} className="mt-5 p-3 text-danger d-flex align-items-center" style={{ cursor: 'pointer' }}>
             <LogOut size={20} className="me-3" /> Logout
          </li>
        </ul>
      </div>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-grow-1 p-5 overflow-auto">
        
        {/* TOP HEADER */}
        <header className="mb-5 d-flex justify-content-between align-items-center">
          <div>
            <h2 className="fw-bold text-dark mb-0">{activeTab}</h2>
            <p className="text-muted small mb-0">Hostel Management Control Unit</p>
          </div>
          
          {/* FUNCTIONAL SYSTEM STATUS */}
          <div className="d-flex align-items-center bg-white p-2 rounded-pill shadow-sm px-4 border border-light">
             <motion.div 
                animate={{ opacity: [1, 0.4, 1], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="bg-success rounded-circle me-3" 
                style={{width: '12px', height: '12px', boxShadow: '0 0 10px #10B981'}}
             />
             <div>
                <span className="d-block fw-bold text-success" style={{fontSize: '11px', letterSpacing: '0.5px'}}>SYSTEM LIVE</span>
                <span className="text-muted fw-medium" style={{fontSize: '10px'}}>{time}</span>
             </div>
          </div>
        </header>

        {/* DYNAMIC CONTENT SWITCH */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab} 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'Overview' && (
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
                    <h6 className="text-muted mb-1">Total Students</h6>
                    <h3 className="fw-bold">452</h3>
                    <div className="text-success small fw-bold">+12 this month</div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
                    <h6 className="text-muted mb-1">Active Complaints</h6>
                    <h3 className="fw-bold text-danger">{complaints.length}</h3>
                    <div className="text-muted small fw-bold">Requires attention</div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
                    <h6 className="text-muted mb-1">Monthly Revenue</h6>
                    <h3 className="fw-bold text-primary">$12,450</h3>
                    <div className="text-success small fw-bold">92% Collected</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Management' && <Management />}
            {activeTab === 'Fee Collection' && <FeeModule />}
            {activeTab === 'High Priority' && <PriorityAlerts />}

            {/* COMPLAINTS TAB WITH DELETE POWER */}
            {activeTab === 'Complaints' && (
              <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="fw-bold m-0 text-dark">Recent Complaints</h5>
                  <span className="badge bg-danger rounded-pill px-3">{complaints.length} Pending</span>
                </div>

                {complaints.length > 0 ? (
                  <div className="row g-3">
                    {complaints.map((c) => (
                      <div className="col-12" key={c.id}>
                        <div className="p-3 border rounded-3 bg-light d-flex justify-content-between align-items-center">
                          <div>
                            <div className="d-flex align-items-center gap-2 mb-1">
                              <span className="badge bg-dark-subtle text-dark">Room {c.room}</span>
                              <span className="fw-bold text-dark">{c.student}</span>
                            </div>
                            <p className="mb-0 text-secondary small">{c.issue}</p>
                          </div>
                          <button 
                            onClick={() => handleDeleteComplaint(c.id, c.room)}
                            className="btn btn-outline-success btn-sm rounded-pill px-3 fw-bold"
                          >
                            <Trash2 size={16} className="me-1" /> Resolve & Clear
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <CheckCircle size={50} className="text-success mb-3 opacity-25" />
                    <h6 className="text-muted fw-bold">All caught up! No complaints found.</h6>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminDashboard;