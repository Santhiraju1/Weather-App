import React, { useState } from 'react';
import './UserList.css';

const UserList = ({ users }) => {
  const [editUser, setEditUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleEditUser = (user) => {
    setEditUser(user);
  };

  const handleSaveEdit = () => {
    setEditUser(null);
  };

  const handleDeleteUser = (id) => {
    // Add delete functionality if required
  };

  return (
    <div className="userlist-container">
      <h2>User List</h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{showPassword ? user.password : '***'}</td>
              <td>
                <button onClick={() => handleEditUser(user)}>Edit</button>
                <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {editUser && (
        <div className="edit-form">
          <h3>Edit User</h3>
          <input
            type="text"
            value={editUser.name}
            onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
          />
          <input
            type={showPassword ? 'text' : 'password'}
            value={editUser.password}
            onChange={(e) =>
              setEditUser({ ...editUser, password: e.target.value })
            }
          />
          <button onClick={handleSaveEdit}>Save</button>
          <button onClick={() => setEditUser(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default UserList;

