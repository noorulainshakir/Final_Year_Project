import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, User, Hash, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', studentId: '' });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    
    // 1. Existing users ko nikaalein check karne ke liye
    const existingUsers = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
    
    if (existingUsers.find(u => u.email === formData.email)) {
      return toast.error("This email is already registered!");
    }

    // --- DEMO LOGIC: Auto-Approve Student ---
    const newUser = { 
      ...formData, 
      role: 'Student',
      status: 'Approved', // Taake dashboard foran khul jaye
      room: '302-B' 
    };

    // 2. Student list mein save karein
    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem('registeredStudents', JSON.stringify(updatedUsers));
    
    // 3. Application list mein bhi 'Approved' entry daal dein (Dashboard access ke liye)
    const existingApps = JSON.parse(localStorage.getItem('hostelApps') || '[]');
    localStorage.setItem('hostelApps', JSON.stringify([...existingApps, newUser]));

    // 4. AUTO-LOGIN: Session set karein
    localStorage.setItem('userRole', 'Student');
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('currentUser', JSON.stringify(newUser)); 
    
    toast.success("Account Created! Portal Fully Unlocked.");
    
    // 5. Dashboard par bhej dein
    navigate('/student-dashboard'); 
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center" 
         style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="row shadow-lg bg-white overflow-hidden" 
        style={{ width: '500px', borderRadius: '24px' }}
      >
        <div className="col-12 p-5">
          <div className="text-center mb-4">
            <div className="bg-primary d-inline-block p-3 rounded-circle text-white mb-3">
              <UserPlus size={28} />
            </div>
            <h3 className="fw-bold text-dark">Create Account</h3>
            <p className="text-muted small">Enter your details to join HostelFlow</p>
          </div>

          <form onSubmit={handleRegister}>
            {/* Full Name */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted text-uppercase">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><User size={18} className="text-secondary" /></span>
                <input 
                  type="text" 
                  className="form-control bg-light border-0 p-3 shadow-none" 
                  placeholder="Ali Khan" 
                  required 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                />
              </div>
            </div>

            {/* Student ID */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted text-uppercase">Student ID / Roll No</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><Hash size={18} className="text-secondary" /></span>
                <input 
                  type="text" 
                  className="form-control bg-light border-0 p-3 shadow-none" 
                  placeholder="FA24-BCS-001" 
                  required 
                  onChange={(e) => setFormData({...formData, studentId: e.target.value})} 
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted text-uppercase">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><Mail size={18} className="text-secondary" /></span>
                <input 
                  type="email" 
                  className="form-control bg-light border-0 p-3 shadow-none" 
                  placeholder="name@student.com" 
                  required 
                  onChange={(e) => setFormData({...formData, email: e.target.value})} 
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="form-label small fw-bold text-muted text-uppercase">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><Lock size={18} className="text-secondary" /></span>
                <input 
                  type="password" 
                  className="form-control bg-light border-0 p-3 shadow-none" 
                  placeholder="••••••••" 
                  required 
                  onChange={(e) => setFormData({...formData, password: e.target.value})} 
                />
              </div>
            </div>

            <button 
              className="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2" 
              type="submit"
            >
              Register & Access Portal <ChevronRight size={18} />
            </button>
          </form>

          <p className="text-center mt-4 small text-muted">
            Already have an account? <Link to="/login" className="text-primary fw-bold text-decoration-none">Login Here</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;