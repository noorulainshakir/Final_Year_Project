import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Professional English Success Message
    toast.success("Message Sent Successfully! Our team will get back to you within 24 hours.");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-white min-vh-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* --- HERO SECTION --- */}
      <section className="py-5 bg-primary text-white text-center">
        <div className="container py-5">
          <h1 className="display-4 fw-bold mb-3" style={{ letterSpacing: '-1.5px' }}>Contact Support</h1>
          <p className="opacity-75 lead mx-auto" style={{ maxWidth: '600px' }}>
            Have questions about the portal or facing technical issues? Reach out to us anytime.
          </p>
        </div>
      </section>

      <div className="container py-5" style={{ marginTop: '-50px' }}>
        <div className="row g-4">
          {/* Info Cards */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg p-4 rounded-4 h-100">
              <h4 className="fw-bold mb-4 text-dark">Contact Information</h4>
              <div className="d-grid gap-4">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary-subtle p-3 rounded-3 text-primary"><Mail size={24} /></div>
                  <div>
                    <p className="mb-0 small text-muted fw-bold">Email Address</p>
                    <h6 className="mb-0 fw-bold text-dark">support@hostelflow.com</h6>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary-subtle p-3 rounded-3 text-primary"><Phone size={24} /></div>
                  <div>
                    <p className="mb-0 small text-muted fw-bold">Phone Support</p>
                    <h6 className="mb-0 fw-bold text-dark">+92 (300) 456-7890</h6>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary-subtle p-3 rounded-3 text-primary"><MapPin size={24} /></div>
                  <div>
                    <p className="mb-0 small text-muted fw-bold">Office Location</p>
                    <h6 className="mb-0 fw-bold text-dark">H-12 Sector, Tech Avenue, Islamabad</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-lg p-4 p-md-5 rounded-4 bg-white">
              <h4 className="fw-bold mb-4 text-dark">Submit an Inquiry</h4>
              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-muted uppercase">Your Full Name</label>
                    <input 
                      type="text" 
                      className="form-control p-3 bg-light border-0 rounded-3 shadow-none fw-medium" 
                      placeholder="e.g. John Doe" 
                      required 
                      value={formData.name} 
                      onChange={(e) => setFormData({...formData, name: e.target.value})} 
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-bold text-muted">Email Address</label>
                    <input 
                      type="email" 
                      className="form-control p-3 bg-light border-0 rounded-3 shadow-none fw-medium" 
                      placeholder="e.g. name@hostel.com" 
                      required 
                      value={formData.email} 
                      onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-bold text-muted">Message Details</label>
                    <textarea 
                      className="form-control p-3 bg-light border-0 rounded-3 shadow-none fw-medium" 
                      rows="5" 
                      placeholder="How can our support team assist you today?" 
                      required
                      value={formData.message} 
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="col-12 text-end">
                    <button type="submit" className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow d-inline-flex align-items-center gap-2 transition-all">
                      Send Message <Send size={18} />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;