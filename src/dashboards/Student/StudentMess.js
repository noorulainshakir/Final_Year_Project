import React from 'react';
import { Utensils, Clock } from 'lucide-react';

const StudentMess = () => {
  const weeklyMenu = [
    { day: 'Monday', b: 'Paratha + Chai', l: 'Daal Chawal', d: 'Chicken Karahi' },
    { day: 'Tuesday', b: 'Omelet + Bread', l: 'Mix Veg', d: 'Aloo Gosht' },
    { day: 'Wednesday', b: 'Channa + Puri', l: 'Kari Pakora', d: 'Biryani' },
  ];

  return (
    <div className="card border-0 shadow-sm p-4 rounded-4">
      <div className="d-flex align-items-center mb-4">
        <Utensils className="text-primary me-2" />
        <h5 className="fw-bold mb-0">Weekly Mess Schedule</h5>
      </div>
      <div className="table-responsive">
        <table className="table table-borderless align-middle">
          <thead className="table-light">
            <tr className="small text-muted">
              <th>DAY</th>
              <th>BREAKFAST</th>
              <th>LUNCH</th>
              <th>DINNER</th>
            </tr>
          </thead>
          <tbody>
            {weeklyMenu.map((m, i) => (
              <tr key={i} className="border-bottom">
                <td className="fw-bold text-primary">{m.day}</td>
                <td className="small">{m.b}</td>
                <td className="small">{m.l}</td>
                <td className="small">{m.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 p-3 bg-light rounded-3 d-flex align-items-center">
        <Clock size={18} className="me-2 text-warning" />
        <span className="small text-muted"><strong>Note:</strong> Dinner timing is 08:00 PM to 10:00 PM.</span>
      </div>
    </div>
  );
};

export default StudentMess;