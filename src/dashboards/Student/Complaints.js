import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Send, AlertCircle } from 'lucide-react';

const Complaints = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulated API Call
    setTimeout(() => {
      setLoading(false);
      toast.success('Complaint Registered! Admin will review it soon.', {
        duration: 4000,
        icon: '📩',
        style: { borderRadius: '12px', background: '#1E293B', color: '#fff' }
      });
      e.target.reset(); // Form clear kar dega
    }, 2000);
  };

  return (
    <div className="card border-0 shadow-sm p-4 rounded-4 animate__animated animate__fadeIn">
      <div className="d-flex align-items-center mb-4 text-danger">
        <AlertCircle className="me-2" />
        <h5 className="fw-bold mb-0">Lodge a New Complaint</h5>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label small fw-bold text-muted">Category</label>
          <select className="form-select border-0 bg-light py-2" required>
            <option value="">Select Category...</option>
            <option>Electrical Issue</option>
            <option>Plumbing (Water)</option>
            <option>Internet/Wi-Fi</option>
            <option>Mess Food Quality</option>
            <option>Room Cleaning</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label small fw-bold text-muted">Issue Description</label>
          <textarea 
            className="form-control border-0 bg-light" 
            rows="4" 
            placeholder="Please describe your problem in detail..."
            required
          ></textarea>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-sm d-flex align-items-center justify-content-center"
          style={{ backgroundColor: '#4F46E5' }}
        >
          {loading ? (
            <span className="spinner-border spinner-border-sm me-2"></span>
          ) : (
            <><Send size={18} className="me-2" /> Submit Complaint</>
          )}
        </button>
      </form>
    </div>
  );
};

export default Complaints;