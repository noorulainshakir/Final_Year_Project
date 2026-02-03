import React from 'react';
import { CheckCircle, Clock } from 'lucide-react';

const FeeModule = () => {
  return (
    <div className="row g-3">
      <div className="col-md-6">
        <div className="card border-0 shadow-sm p-3 rounded-4 bg-success-subtle border-start border-success border-4">
          <h6 className="text-success fw-bold">Paid This Month</h6>
          <h3>PKR 120,000</h3>
        </div>
      </div>
      <div className="col-md-6">
        <div className="card border-0 shadow-sm p-3 rounded-4 bg-danger-subtle border-start border-danger border-4">
          <h6 className="text-danger fw-bold">Pending Dues</h6>
          <h3>PKR 15,000</h3>
        </div>
      </div>
    </div>
  );
};
export default FeeModule;