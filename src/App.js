import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Import your pages and dashboards
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register'; // <--- Ye miss tha
import AdminDashboard from './dashboards/Admin/AdminDashboard';
import WardenDashboard from './dashboards/Warden/WardenDashboard';
import StudentDashboard from './dashboards/Student/StudentDashboard';

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Navbar />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> {/* <--- Register Route Added */}

          {/* ADMIN PORTAL: Login logic navigate('/admin-dashboard') se match karne ke liye path change kiya */}
          <Route path="/admin-dashboard/*" element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          {/* WARDEN PORTAL */}
          <Route path="/warden-dashboard/*" element={
            <ProtectedRoute allowedRoles={['Admin', 'Warden']}>
              <WardenDashboard />
            </ProtectedRoute>
          } />

          {/* STUDENT PORTAL */}
          <Route path="/student-dashboard/*" element={
            <ProtectedRoute allowedRoles={['Admin', 'Warden', 'Student']}>
              <StudentDashboard />
            </ProtectedRoute>
          } />

          {/* Fallback to Home if route not found */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;