import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCheck, Utensils, Layout, LogOut, LayoutDashboard } from 'lucide-react';

// Import Sub-modules
import Attendance from './Attendance';
import MessManagement from './MessManagement';

const WardenDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const menuItems = [
    { name: 'Overview', icon: <LayoutDashboard size={20} /> },
    { name: 'Attendance', icon: <UserCheck size={20} /> },
    { name: 'Mess Management', icon: <Utensils size={20} /> },
    { name: 'Room Allocation', icon: <Layout size={20} /> },
  ];

  return (
    <div className="d-flex" style={{ backgroundColor: '#F1F5F9', minHeight: '100vh' }}>
      
      {/* SIDEBAR - Warden Theme (Greenish Accent) */}
      <div className="text-white p-4 shadow-lg" style={{ width: '280px', backgroundColor: '#0F172A', height: '100vh', position: 'sticky', top: 0 }}>
        <div className="mb-5 text-center">
          <h4 className="fw-bold" style={{ color: '#10B981' }}>WARDEN PORTAL</h4>
          <span className="badge bg-success-subtle text-success small">Security & Management</span>
        </div>

        <ul className="list-unstyled">
          {menuItems.map((item) => (
            <li 
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`mb-2 p-3 rounded-3 d-flex align-items-center transition-all ${activeTab === item.name ? 'bg-success text-white shadow' : 'text-secondary'}`}
              style={{ cursor: 'pointer' }}
            >
              <span className="me-3">{item.icon}</span>
              <span className="fw-medium">{item.name}</span>
            </li>
          ))}
          <li className="mt-5 p-3 text-danger d-flex align-items-center" style={{ cursor: 'pointer' }}>
            <LogOut size={20} className="me-3" /> Logout
          </li>
        </ul>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="flex-grow-1 p-5 overflow-auto">
        <header className="mb-4">
          <h2 className="fw-bold text-dark">{activeTab}</h2>
          <p className="text-muted small">Manage student activities and hostel assets.</p>
        </header>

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
                <div className="col-md-6">
                  <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
                    <h5 className="fw-bold">Morning Check-in</h5>
                    <h2 className="text-success">92% Done</h2>
                    <p className="text-muted small">Most students have marked their attendance.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
                    <h5 className="fw-bold">Empty Rooms</h5>
                    <h2 className="text-primary">12 Rooms</h2>
                    <p className="text-muted small">Available for new allocations.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Attendance' && <Attendance />}
            {activeTab === 'Mess Management' && <MessManagement />}
            {activeTab === 'Room Allocation' && (
               <div className="card p-5 text-center shadow-sm rounded-4 border-0">
                 <h5>Room Allocation View</h5>
                 <p className="text-muted">Floor maps coming soon...</p>
               </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default WardenDashboard;