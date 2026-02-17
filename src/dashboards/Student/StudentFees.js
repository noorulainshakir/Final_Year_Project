import React, { useState } from 'react';
import { CreditCard, CheckCircle, Clock, Printer } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentFees = () => {
  // Demo Data: Isay aap apni zaroorat ke mutabiq change kar sakti hain
  const [feesData, setFeesData] = useState([
    { id: 1, type: 'Hostel Admission Fee', amount: '15000', dueDate: '15 Feb 2026', status: 'Paid' },
    { id: 2, type: 'Monthly Room Rent (Feb)', amount: '8000', dueDate: '05 March 2026', status: 'Pending' },
    { id: 3, type: 'Mess Charges (Feb)', amount: '6500', dueDate: '05 March 2026', status: 'Pending' }
  ]);

  // Payment handle karne ke liye (Demo Mode)
  const handlePayment = (id) => {
    const updatedFees = feesData.map(fee => 
      fee.id === id ? { ...fee, status: 'Paid' } : fee
    );
    setFeesData(updatedFees);
    toast.success("Payment Successful! Receipt generated.");
  };

  // Statement Download/Print karne ke liye
  const handleDownload = () => {
    toast.loading("Generating Statement...", { duration: 1500 });
    setTimeout(() => {
      window.print(); // Ye browser ka print dialog kholega
    }, 1000);
  };

  return (
    <div className="container-fluid p-0">
      {/* 1. Summary Cards (Don't show in Print) */}
      <div className="row g-4 mb-4 d-print-none">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4 rounded-4 bg-primary text-white">
            <p className="small opacity-75 mb-1 text-uppercase fw-bold">Total Outstanding</p>
            <h2 className="fw-bold mb-0">14,500 PKR</h2>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm p-4 rounded-4 bg-white border-start border-success border-4">
            <p className="small text-muted mb-1 text-uppercase fw-bold">Last Payment Received</p>
            <h4 className="fw-bold mb-0 text-success">15,000 PKR - Feb 10</h4>
          </div>
        </div>
      </div>

      {/* 2. Fees Table Card */}
      <div className="card border-0 shadow-sm rounded-4 bg-white overflow-hidden printable-area">
        <div className="card-header bg-transparent border-0 p-4 d-flex justify-content-between align-items-center">
          <div>
            <h5 className="fw-bold mb-0 text-dark">Fee Structure & History</h5>
            <small className="text-muted d-none d-print-block">Generated on: {new Date().toLocaleDateString()}</small>
          </div>
          <button 
            onClick={handleDownload} 
            className="btn btn-outline-primary btn-sm rounded-pill px-4 fw-bold d-print-none shadow-sm d-flex align-items-center gap-2"
          >
            <Printer size={16} /> Print Statement
          </button>
        </div>
        
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="bg-light text-uppercase">
              <tr>
                <th className="border-0 px-4 py-3 text-muted small">Fee Description</th>
                <th className="border-0 px-4 py-3 text-muted small">Amount</th>
                <th className="border-0 px-4 py-3 text-muted small">Due Date</th>
                <th className="border-0 px-4 py-3 text-muted small">Status</th>
                <th className="border-0 px-4 py-3 text-muted small text-end d-print-none">Action</th>
              </tr>
            </thead>
            <tbody>
              {feesData.map((fee) => (
                <tr key={fee.id} className="align-middle">
                  <td className="px-4 py-4 fw-medium text-dark">{fee.type}</td>
                  <td className="px-4 py-4 fw-bold">{fee.amount} PKR</td>
                  <td className="px-4 py-4 text-muted">{fee.dueDate}</td>
                  <td className="px-4 py-4">
                    <span className={`badge px-3 py-2 rounded-pill fw-bold ${fee.status === 'Paid' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'}`}>
                      {fee.status === 'Paid' ? <CheckCircle size={14} className="me-1"/> : <Clock size={14} className="me-1"/>}
                      {fee.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-end d-print-none">
                    {fee.status === 'Pending' ? (
                      <button 
                        onClick={() => handlePayment(fee.id)} 
                        className="btn btn-primary btn-sm rounded-pill px-3 fw-bold shadow-sm"
                      >
                        <CreditCard size={14} className="me-1" /> Pay Now
                      </button>
                    ) : (
                      <button className="btn btn-light btn-sm rounded-pill px-3 disabled text-muted fw-bold">
                        Paid ✅
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Footer for Print Only */}
      <div className="d-none d-print-block mt-5 text-center">
        <hr />
        <p className="small text-muted">This is a computer-generated document. No signature is required.</p>
        <p className="fw-bold text-primary">HostelFlow Management System</p>
      </div>

      {/* 4. Print Specific Styling */}
      <style>
        {`
          @media print {
            body { background: white !important; }
            .d-print-none { display: none !important; }
            .printable-area { border: none !important; width: 100% !important; }
            .card { box-shadow: none !important; border: 1px solid #eee !important; }
            /* Sidebar aur Navbar hide karne ke liye */
            nav, aside, .sidebar-wrapper, .navbar { display: none !important; }
          }
        `}
      </style>
    </div>
  );
};

export default StudentFees;