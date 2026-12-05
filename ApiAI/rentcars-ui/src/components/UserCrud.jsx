import { useState } from 'react';
import { usersApi } from '../services/api';

export default function UserCrud({ users, onRefresh }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('USER');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        const payload = {
          email,
          role,
          ...(password ? { password } : {}),
        };
        await usersApi.update(editingId, payload);
        setEditingId(null);
      } else {
        await usersApi.create({ email, password, role });
      }
      setEmail('');
      setPassword('');
      setRole('USER');
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (u) => {
    setEditingId(u.id);
    setEmail(u.email);
    setPassword('');
    setRole(u.roles?.[0] ?? 'USER');
    setError('');
  };

  const handleCancel = () => {
    setEditingId(null);
    setEmail('');
    setPassword('');
    setRole('USER');
    setError('');
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await usersApi.delete(id);
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card full-width">
      <div className="card-header">
        <h2>User Management (Admin Only)</h2>
        <span className="count-badge">{users.length} users</span>
      </div>
      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit} className="form-row">
        <input
          type="email"
          placeholder="User Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder={editingId ? 'New Password (optional)' : 'Password (min 6 chars)'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required={!editingId}
        />
        <select value={role} onChange={(e) => setRole(e.target.value)} required>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        <button type="submit">{editingId ? 'Update' : 'Add User'}</button>
        {editingId && (
          <button type="button" className="secondary" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="3" className="empty-state">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.email}</td>
                  <td>
                    <span className="category-pill">
                      {u.roles?.join(', ') || 'USER'}
                    </span>
                  </td>
                  <td className="actions">
                    <button
                      type="button"
                      className="sm"
                      onClick={() => handleEdit(u)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="sm danger"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
