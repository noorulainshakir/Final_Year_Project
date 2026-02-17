import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ApplicationForm = () => {
  const [formData, setFormData] = useState({ fullName: '', studentId: '', department: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) return toast.error("Please login again");

    const testData = { 
      ...formData, 
      email: currentUser.email, 
      status: 'Approved', 
      room: '302-B', 
      id: Date.now() 
    };

    const existingApps = JSON.parse(localStorage.getItem('hostelApps') || '[]');
    const filteredApps = existingApps.filter(app => app.email !== currentUser.email);
    localStorage.setItem('hostelApps', JSON.stringify([...filteredApps, testData]));
    
    const updatedUser = { ...currentUser, status: 'Approved' };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    toast.success("Room Allocated! System Refreshing...");
    setTimeout(() => window.location.reload(), 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-100 text-start">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label small fw-bold text-muted">FULL NAME</label>
          <input type="text" className="form-control bg-light border-0 p-3 shadow-none" required 
            placeholder="Ali Khan" onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
        </div>

        <div className="mb-3">
          <label className="form-label small fw-bold text-muted">REGISTRATION ID</label>
          <input type="text" className="form-control bg-light border-0 p-3 shadow-none" required 
            placeholder="FA24-BCS-001" onChange={(e) => setFormData({...formData, studentId: e.target.value})} />
        </div>

        <div className="mb-4">
          <label className="form-label small fw-bold text-muted">DEPARTMENT</label>
          <select className="form-select bg-light border-0 p-3 shadow-none" required 
            onChange={(e) => setFormData({...formData, department: e.target.value})}>
            <option value="">Select Department</option>
            <option value="CS">Computer Science</option>
            <option value="BBA">Business Administration</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100 py-3 fw-bold rounded-3 shadow-sm d-flex align-items-center justify-content-center gap-2">
          Submit & Allocate Room <Send size={18} />
        </button>
      </form>
    </motion.div>
  );
};

export default ApplicationForm; // Yeh line miss nahi honi chahiye!