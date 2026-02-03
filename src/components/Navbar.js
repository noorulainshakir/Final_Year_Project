import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="navbar navbar-expand-lg py-3 sticky-top bg-white border-bottom shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bolder d-flex align-items-center gap-2" to="/">
          <div className="bg-primary rounded-3 p-1 shadow-sm"><Zap size={22} className="text-white" /></div>
          <span style={{ fontSize: '1.4rem', letterSpacing: '-1px', color: '#0F172A' }}>Hostel<span className="text-primary">Flow</span></span>
        </Link>
        <div className="collapse navbar-collapse justify-content-center">
          <ul className="navbar-nav gap-2">
            <li className="nav-item"><Link className="nav-link px-3 fw-semibold text-dark" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link px-3 fw-semibold text-dark opacity-75" to="/about">About Us</Link></li>
            <li className="nav-item"><Link className="nav-link px-3 fw-semibold text-dark opacity-75" to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="d-flex gap-2">
          <button onClick={() => navigate('/login')} className="btn btn-outline-primary px-4 rounded-pill fw-bold">Login</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;