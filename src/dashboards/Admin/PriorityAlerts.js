import React, { useState } from 'react';
import { AlertOctagon, CheckCircle, Clock, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const PriorityAlerts = () => {
  // Alerts Data
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'Emergency', message: 'Fire Alarm triggered in Wing B', time: '10 mins ago', severity: 'high' },
    { id: 2, type: 'Security', message: 'Main Gate unauthorized entry attempt', time: '25 mins ago', severity: 'high' },
    { id: 3, type: 'Maintenance', message: 'Main Water Tank overflow risk', time: '1 hour ago', severity: 'medium' },
  ]);

  // Function to resolve and delete alert
  const handleResolve = (id, type) => {
    const confirmResolve = window.confirm(`Mark ${type} alert as resolved and remove?`);
    if (confirmResolve) {
      setAlerts(alerts.filter(alert => alert.id !== id));
      toast.success(`Priority Alert: ${type} has been cleared!`, {
        icon: '🛡️',
        style: {
          borderRadius: '12px',
          background: '#1e293b',
          color: '#fff',
        }
      });
    }
  };

  return (
    <div className="card border-0 shadow-sm p-4 rounded-4 bg-white">
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
        <div>
          <h5 className="fw-bold text-danger mb-0 d-flex align-items-center">
            <AlertOctagon className="me-2" /> Critical System Alerts
          </h5>
          <p className="text-muted small mb-0">Immediate action may be required</p>
        </div>
        <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill">
          {alerts.length} Active Alerts
        </span>
      </div>

      <div className="row g-3">
        {alerts.length > 0 ? (
          alerts.map((alert) => (
            <div className="col-12" key={alert.id}>
              <div className={`p-3 border-start border-4 rounded-3 shadow-sm d-flex justify-content-between align-items-center ${alert.severity === 'high' ? 'border-danger bg-danger-subtle' : 'border-warning bg-warning-subtle'}`}
                   style={{ backgroundColor: alert.severity === 'high' ? '#fff5f5' : '#fffdf0' }}>
                <div className="d-flex align-items-center">
                  <div className={`p-2 rounded-circle me-3 ${alert.severity === 'high' ? 'bg-danger text-white' : 'bg-warning text-dark'}`}>
                    <AlertOctagon size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0 text-dark">{alert.type} Alert</h6>
                    <p className="mb-1 text-secondary small">{alert.message}</p>
                    <div className="d-flex align-items-center text-muted small" style={{ fontSize: '11px' }}>
                      <Clock size={12} className="me-1" /> {alert.time}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleResolve(alert.id, alert.type)}
                  className="btn btn-dark btn-sm rounded-pill px-3 d-flex align-items-center gap-1 shadow"
                >
                  <CheckCircle size={14} /> Resolve & Clear
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-5">
            <CheckCircle size={60} className="text-success mb-3 opacity-25" />
            <h5 className="text-muted">No High Priority Alerts!</h5>
            <p className="text-secondary small">System is running smoothly.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PriorityAlerts;