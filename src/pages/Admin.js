import React, { useState } from 'react';

const Admin = () => {
  const [users, setUsers] = useState([
    { id: 1, username: 'johnDoe', password: '123456', role: 'Admin' },
    { id: 2, username: 'janeDoe', password: 'abcdef', role: 'User' },
  ]);

  const [showPasswords, setShowPasswords] = useState({});
  const [newUser, setNewUser] = useState({ id: '', username: '', password: '', role: '' });
  const [editMode, setEditMode] = useState(false);
  const [currentUserId, setCurrentUserId] = useState(null);

  const togglePasswordVisibility = (id) => {
    setShowPasswords((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const handleAddUser = () => {
    if (newUser.username && newUser.password && newUser.role) {
      setUsers([...users, { ...newUser, id: users.length + 1 }]);
      setNewUser({ id: '', username: '', password: '', role: '' });
    }
  };

  const handleUpdate = (id) => {
    const userToUpdate = users.find((user) => user.id === id);
    setNewUser(userToUpdate);
    setEditMode(true);
    setCurrentUserId(id);
  };

  const handleSaveUpdate = () => {
    setUsers(
      users.map((user) =>
        user.id === currentUserId
          ? { ...user, username: newUser.username, password: newUser.password, role: newUser.role }
          : user
      )
    );
    setNewUser({ id: '', username: '', password: '', role: '' });
    setEditMode(false);
    setCurrentUserId(null);
  };

  const handleDelete = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="container mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-semibold mb-4">{editMode ? 'Update User' : 'Add User'}</h1>
        <form className="mb-4">
          <div className="mb-4">
            <label htmlFor="username" className="block text-gray-700 font-medium mb-2">Username</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              id="username"
              name="username"
              value={newUser.username}
              onChange={handleInputChange}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              id="password"
              name="password"
              value={newUser.password}
              onChange={handleInputChange}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="role" className="block text-gray-700 font-medium mb-2">Role</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              id="role"
              name="role"
              value={newUser.role}
              onChange={handleInputChange}
            />
          </div>
          {editMode ? (
            <button type="button" className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-400" onClick={handleSaveUpdate}>
              Save Changes
            </button>
          ) : (
            <button type="button" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-400" onClick={handleAddUser}>
              Add User
            </button>
          )}
        </form>

        <h2 className="text-xl font-semibold mb-4">Users</h2>
        <table className="w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-2 px-4 border-b">User ID</th>
              <th className="py-2 px-4 border-b">Username</th>
              <th className="py-2 px-4 border-b">Password</th>
              <th className="py-2 px-4 border-b">Role</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="py-2 px-4 border-b">{user.id}</td>
                <td className="py-2 px-4 border-b">{user.username}</td>
                <td className="py-2 px-4 border-b">
                  {showPasswords[user.id] ? user.password : '••••••••'}
                  <button
                    className="ml-2 text-blue-500 hover:underline"
                    onClick={() => togglePasswordVisibility(user.id)}
                  >
                    {showPasswords[user.id] ? 'Hide' : 'Show'}
                  </button>
                </td>
                <td className="py-2 px-4 border-b">{user.role}</td>
                <td className="py-2 px-4 border-b">
                  <button className="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-400 mr-2" onClick={() => handleUpdate(user.id)}>
                    Update
                  </button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-400" onClick={() => handleDelete(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;





