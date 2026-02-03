import React, { useState } from 'react';
import { Utensils, Save, Edit3, Trash2, Plus, X } from 'lucide-react';
import toast from 'react-hot-toast';

const MessManagement = () => {
  // 1. Initial State (List of days)
  const [menuList, setMenuList] = useState([
    { id: 1, day: 'Monday', breakfast: 'Omelet/Paratha', lunch: 'Daal Mash', dinner: 'Chicken Karahi' },
    { id: 2, day: 'Tuesday', breakfast: 'Boiled Egg/Toast', lunch: 'Mix Veg', dinner: 'Koftay' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentMenu, setCurrentMenu] = useState({ id: null, day: '', breakfast: '', lunch: '', dinner: '' });

  // Modal Control
  const handleOpenModal = (item = null) => {
    if (item) {
      setCurrentMenu(item);
      setEditMode(true);
    } else {
      setCurrentMenu({ id: null, day: '', breakfast: '', lunch: '', dinner: '' });
      setEditMode(false);
    }
    setShowModal(true);
  };

  // 2. SAVE & UPDATE FUNCTIONALITY
  const handleSave = (e) => {
    e.preventDefault();
    if (editMode) {
      // Update logic
      setMenuList(menuList.map(m => m.id === currentMenu.id ? currentMenu : m));
      toast.success(`${currentMenu.day} menu updated!`, { icon: '🔄' });
    } else {
      // Add logic
      const newEntry = { ...currentMenu, id: Date.now() };
      setMenuList([...menuList, newEntry]);
      toast.success('New day added to mess schedule!', { icon: '🍱' });
    }
    setShowModal(false);
  };

  // 3. DELETE FUNCTIONALITY
  const handleDelete = (id, day) => {
    if (window.confirm(`Are you sure you want to remove ${day} from the menu?`)) {
      setMenuList(menuList.filter(m => m.id !== id));
      toast.error(`${day} menu deleted.`);
    }
  };

  const handleBroadcast = (day) => {
    toast.success(`Broadcasting ${day}'s menu to all students!`, { icon: '📢' });
  };

  return (
    <div className="card border-0 shadow-sm p-4 rounded-4 animate__animated animate__fadeIn">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="fw-bold mb-0 text-dark">Mess Menu Control</h5>
          <p className="text-muted small mb-0">Manage and broadcast weekly meals</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn btn-primary btn-sm rounded-pill px-4 py-2 shadow-sm d-flex align-items-center">
          <Plus size={18} className="me-1" /> Add New Day
        </button>
      </div>

      <div className="row g-4">
        {menuList.map((m) => (
          <div className="col-lg-6" key={m.id}>
            <div className="p-4 border rounded-4 bg-white shadow-sm hover-shadow-md transition-all border-top-0" style={{ borderLeft: '5px solid #4F46E5' }}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold text-primary mb-0">{m.day}</h6>
                <div className="d-flex gap-2">
                  <button onClick={() => handleOpenModal(m)} className="btn btn-light btn-sm text-primary rounded-circle p-2"><Edit3 size={16} /></button>
                  <button onClick={() => handleDelete(m.id, m.day)} className="btn btn-light btn-sm text-danger rounded-circle p-2"><Trash2 size={16} /></button>
                </div>
              </div>

              <div className="small mb-2"><strong>Breakfast:</strong> <span className="text-muted">{m.breakfast}</span></div>
              <div className="small mb-2"><strong>Lunch:</strong> <span className="text-muted">{m.lunch}</span></div>
              <div className="small mb-3"><strong>Dinner:</strong> <span className="text-muted">{m.dinner}</span></div>

              <button onClick={() => handleBroadcast(m.day)} className="btn btn-outline-success w-100 rounded-pill btn-sm fw-bold">
                <Save size={16} className="me-2" /> Broadcast to Students
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- MODAL FORM FOR ADD/EDIT --- */}
      {showModal && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: 'rgba(0,0,0,0.6)', zIndex: 1050 }}>
          <div className="bg-white p-4 rounded-4 shadow-lg animate__animated animate__zoomIn" style={{ width: '450px' }}>
            <div className="d-flex justify-content-between mb-3 border-bottom pb-2">
              <h5 className="fw-bold m-0">{editMode ? 'Edit Meal Plan' : 'Add New Meal Plan'}</h5>
              <X className="cursor-pointer" onClick={() => setShowModal(false)} />
            </div>
            <form onSubmit={handleSave}>
              <div className="mb-3">
                <label className="small fw-bold mb-1">Select Day</label>
                <select className="form-select bg-light border-0" value={currentMenu.day} onChange={(e) => setCurrentMenu({...currentMenu, day: e.target.value})} required>
                  <option value="">Choose...</option>
                  <option>Monday</option><option>Tuesday</option><option>Wednesday</option>
                  <option>Thursday</option><option>Friday</option><option>Saturday</option><option>Sunday</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="small fw-bold mb-1">Breakfast Menu</label>
                <input type="text" className="form-control bg-light border-0" value={currentMenu.breakfast} onChange={(e) => setCurrentMenu({...currentMenu, breakfast: e.target.value})} placeholder="e.g. Paratha + Chai" required />
              </div>
              <div className="mb-3">
                <label className="small fw-bold mb-1">Lunch Menu</label>
                <input type="text" className="form-control bg-light border-0" value={currentMenu.lunch} onChange={(e) => setCurrentMenu({...currentMenu, lunch: e.target.value})} placeholder="e.g. Rice + Daal" required />
              </div>
              <div className="mb-4">
                <label className="small fw-bold mb-1">Dinner Menu</label>
                <input type="text" className="form-control bg-light border-0" value={currentMenu.dinner} onChange={(e) => setCurrentMenu({...currentMenu, dinner: e.target.value})} placeholder="e.g. Chicken Roast" required />
              </div>
              <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 shadow-sm fw-bold">
                {editMode ? 'Update Menu' : 'Save New Plan'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MessManagement;