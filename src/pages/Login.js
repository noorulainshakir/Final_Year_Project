import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { User, Lock, Mail, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student'); // Dropdown value
  const navigate = useNavigate();

  // MOCK DATABASE
  const usersDB = [
    { email: 'admin@hostel.com', password: '123', role: 'Admin' },
    { email: 'warden@hostel.com', password: '123', role: 'Warden' },
    { email: 'student@hostel.com', password: '123', role: 'Student' }
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    // Check if email exists and matches the selected role
    const foundUser = usersDB.find(u => u.email === email && u.role === role);

    if (foundUser) {
      if (foundUser.password === password) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userRole', foundUser.role);
        localStorage.setItem('userEmail', foundUser.email);

        toast.success(`Welcome back! Accessing ${foundUser.role} Portal`);
        
        // Redirect based on the logged-in role
        if (foundUser.role === 'Admin') navigate('/admin');
        else if (foundUser.role === 'Warden') navigate('/warden');
        else navigate('/student');
      } else {
        toast.error("Invalid password. Please try again.");
      }
    } else {
      toast.error("Access Denied: This email is not registered as a " + role);
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center" 
         style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="row shadow-lg bg-white overflow-hidden" style={{ width: '850px', borderRadius: '24px' }}>
        {/* Left Side Info */}
        <div className="col-md-5 bg-dark text-white p-5 d-none d-md-flex flex-column justify-content-center">
          <h2 className="fw-bold mb-3">HostelFlow</h2>
          <p className="opacity-75 small">Smart Access Management System. Your role determines your workspace.</p>
          <div className="mt-4 p-2 border border-secondary rounded-3 small text-center">
            Role Hierarchy Active
          </div>
        </div>

        {/* Form Side */}
        <div className="col-md-7 p-5">
          <h3 className="fw-bold mb-4">Portal Login</h3>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label small fw-bold">Select Your Role</label>
              <select className="form-select bg-light border-0 p-3 shadow-none" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Student">Student</option>
                <option value="Warden">Warden / Staff</option>
                <option value="Admin">System Administrator</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><Mail size={18} /></span>
                <input type="email" className="form-control bg-light border-0 p-3 shadow-none" placeholder="name@hostel.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><Lock size={18} /></span>
                <input type="password" className="form-control bg-light border-0 p-3 shadow-none" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>

            <button className="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2" type="submit">
              Access Dashboard <ChevronRight size={18} />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;