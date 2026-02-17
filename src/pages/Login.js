import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Lock, Mail, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student'); 
  const navigate = useNavigate();

  // MOCK DATABASE (For Admin & Warden)
  const usersDB = [
    { email: 'admin@hostel.com', password: '123', role: 'Admin' },
    { email: 'warden@hostel.com', password: '123', role: 'Warden' }
  ];

  const handleLogin = (e) => {
    e.preventDefault();

    let foundUser = null;

    if (role === 'Student') {
      // 1. Pehle LocalStorage se registered students check karein
      const registeredStudents = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
      foundUser = registeredStudents.find(u => u.email === email && u.password === password);
      
      // Extra safety: Agar register wala nahi milta to mock DB check karein
      if (!foundUser) {
        foundUser = { email: 'student@hostel.com', password: '123', role: 'Student' };
        if (!(email === foundUser.email && password === foundUser.password)) foundUser = null;
      }
    } else {
      // 2. Admin ya Warden ke liye Mock DB check karein
      foundUser = usersDB.find(u => u.email === email && u.password === password && u.role === role);
    }

    if (foundUser) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', role);
      localStorage.setItem('currentUser', JSON.stringify(foundUser)); // Student session save
      
      toast.success(`Welcome back! Accessing ${role} Portal`);
      
      // Redirection logic
      if (role === 'Admin') navigate('/admin-dashboard');
      else if (role === 'Warden') navigate('/warden-dashboard');
      else navigate('/student-dashboard');
    } else {
      toast.error("Invalid credentials or role mismatch!");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center" 
         style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} 
                  className="row shadow-lg bg-white overflow-hidden" style={{ width: '850px', borderRadius: '24px' }}>
        
        {/* Left Side Info */}
        <div className="col-md-5 bg-dark text-white p-5 d-none d-md-flex flex-column justify-content-center text-center">
          <h2 className="fw-bold mb-3">HostelFlow</h2>
          <p className="opacity-75 small">Smart Access Management System. Your role determines your workspace.</p>
          <div className="mt-4 p-2 border border-secondary rounded-3 small opacity-50">
            Secure Session Active
          </div>
        </div>

        {/* Form Side */}
        <div className="col-md-7 p-5">
          <h3 className="fw-bold mb-4 text-dark">Portal Login</h3>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted">SELECT ROLE</label>
              <select className="form-select bg-light border-0 p-3 shadow-none" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Student">Student</option>
                <option value="Warden">Warden / Staff</option>
                <option value="Admin">System Administrator</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold text-muted">EMAIL ADDRESS</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><Mail size={18} className="text-secondary" /></span>
                <input type="email" className="form-control bg-light border-0 p-3 shadow-none text-dark" 
                       placeholder="name@hostel.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold text-muted">PASSWORD</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><Lock size={18} className="text-secondary" /></span>
                <input type="password" className="form-control bg-light border-0 p-3 shadow-none text-dark" 
                       placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>

            <button className="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow-sm d-flex align-items-center justify-content-center gap-2 mb-3" type="submit">
              Access Dashboard <ChevronRight size={18} />
            </button>

            {role === 'Student' && (
              <p className="text-center small text-muted">
                New student? <Link to="/register" className="text-primary fw-bold text-decoration-none">Create an account</Link>
              </p>
            )}
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;