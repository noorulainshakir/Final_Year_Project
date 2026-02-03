import React, { useState } from 'react';
import { UserPlus, Trash2, Edit, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';

const Management = () => {
  // 1. Initial State (Ab hum list ko state mein rakhenge taake update ho sakay)
  const [users, setUsers] = useState([
    { id: 1, name: 'Ahmed Ali', role: 'Warden', email: 'ahmed@hostel.com', status: 'Active' },
    { id: 2, name: 'Zain Malik', role: 'Student', email: 'zain@hostel.com', status: 'Active' }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentUser, setCurrentUser] = useState({ id: null, name: '', role: 'Student', email: '' });

  // Modal Open/Close Handlers
  const handleOpenModal = (user = null) => {
    if (user) {
      setCurrentUser(user);
      setEditMode(true);
    } else {
      setCurrentUser({ id: null, name: '', role: 'Student', email: '' });
      setEditMode(false);
    }
    setShowModal(true);
  };

  // 2. SAVE & UPDATE LOGIC (Main Functionality)
  const handleSave = (e) => {
    e.preventDefault();
    
    if (editMode) {
      // Update existing user
      setUsers(users.map(u => u.id === currentUser.id ? { ...currentUser, status: 'Active' } : u));
      toast.success('User updated successfully!');
    } else {
      // Add new user with a new ID
      const newUser = { ...currentUser, id: Date.now(), status: 'Active' };
      setUsers([...users, newUser]);
      toast.success('New user added to the list!');
    }

    setShowModal(false);
  };

  // 3. DELETE LOGIC
  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      setUsers(users.filter(u => u.id !== id));
      toast.error(`${name} removed from screen.`);
    }
  };

  return (
    <div className="card border-0 shadow-sm p-4 rounded-4 position-relative">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold m-0 text-dark">User Management</h5>
        <button onClick={() => handleOpenModal()} className="btn btn-primary rounded-pill px-4 shadow-sm">
          <UserPlus size={18} className="me-2" /> Add User
        </button>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead className="table-light small text-muted">
            <tr>
              <th>NAME</th>
              <th>ROLE</th>
              <th>EMAIL</th>
              <th>STATUS</th>
              <th className="text-end">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="animate__animated animate__fadeIn">
                <td>
                   <div className="d-flex align-items-center">
                      <div className="bg-primary-subtle text-primary rounded-circle p-2 me-2 small fw-bold" style={{width: '35px', textAlign: 'center'}}>
                        {user.name.charAt(0)}
                      </div>
                      <span className="fw-bold text-dark">{user.name}</span>
                   </div>
                </td>
                <td><span className={`badge ${user.role === 'Warden' ? 'bg-info-subtle text-info' : 'bg-warning-subtle text-warning'}`}>{user.role}</span></td>
                <td className="text-muted small">{user.email}</td>
                <td><span className="badge bg-success rounded-pill" style={{fontSize: '10px'}}>{user.status}</span></td>
                <td className="text-end">
                  <button onClick={() => handleOpenModal(user)} className="btn btn-link text-primary p-0 me-3"><Edit size={18} /></button>
                  <button onClick={() => handleDelete(user.id, user.name)} className="btn btn-link text-danger p-0"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- MODAL FORM --- */}
      {showModal && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: 'rgba(0,0,0,0.6)', zIndex: 1050 }}>
          <div className="bg-white p-4 rounded-4 shadow-lg animate__animated animate__zoomIn" style={{ width: '400px' }}>
            <div className="d-flex justify-content-between mb-3 border-bottom pb-2">
              <h5 className="fw-bold m-0">{editMode ? 'Edit User' : 'Add New User'}</h5>
              <X className="cursor-pointer" onClick={() => setShowModal(false)} />
            </div>
            <form onSubmit={handleSave}>
              <div className="mb-3">
                <label className="small fw-bold mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="form-control bg-light border-0" 
                  value={currentUser.name} 
                  onChange={(e) => setCurrentUser({...currentUser, name: e.target.value})} 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="small fw-bold mb-1">Role</label>
                <select 
                  className="form-select bg-light border-0" 
                  value={currentUser.role} 
                  onChange={(e) => setCurrentUser({...currentUser, role: e.target.value})}
                >
                  <option>Student</option>
                  <option>Warden</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="small fw-bold mb-1">Email Address</label>
                <input 
                  type="email" 
                  className="form-control bg-light border-0" 
                  value={currentUser.email} 
                  onChange={(e) => setCurrentUser({...currentUser, email: e.target.value})} 
                  required 
                />
              </div>
              <button type="submit" className="btn btn-primary w-100 rounded-pill py-2 shadow-sm fw-bold">
                <Save size={18} className="me-2" /> {editMode ? 'Update User' : 'Add User Now'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Management;