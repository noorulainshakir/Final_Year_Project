import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => (
  <footer className="pt-5 pb-4 bg-dark text-white-50">
    <div className="container">
      <div className="row g-5 mb-5 text-white">
        <div className="col-lg-4">
          <h4 className="fw-bold mb-4 text-white">Hostel<span className="text-primary">Flow</span></h4>
          <p className="small lh-lg">Empowering student accommodations through digital innovation and secure management solutions.</p>
        </div>
        <div className="col-lg-2 ms-auto">
          <h6 className="fw-bold mb-4">Platform</h6>
          <ul className="list-unstyled small d-grid gap-2">
            <li><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
            <li><Link to="/about" className="text-white-50 text-decoration-none">About Us</Link></li>
            <li><Link to="/contact" className="text-white-50 text-decoration-none">Support</Link></li>
          </ul>
        </div>
        <div className="col-lg-3">
          <h6 className="fw-bold mb-4">Contact Info</h6>
          <ul className="list-unstyled small d-grid gap-3">
            <li><Mail size={16} className="text-primary me-2" /> support@hostelflow.com</li>
            <li><Phone size={16} className="text-primary me-2" /> +92 (300) 4567-890</li>
            <li><MapPin size={16} className="text-primary me-2" /> H-12 Campus, Islamabad</li>
          </ul>
        </div>
      </div>
      <div className="border-top border-secondary pt-4 text-center">
        <p className="small mb-0">© 2026 HostelFlow Inc. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;