import { useState } from 'react';
import { carCategoriesApi } from '../services/api';

export default function CarCategoryCrud({ categories, onRefresh }) {
  const [name, setName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await carCategoriesApi.update(editingId, { name });
        setEditingId(null);
      } else {
        await carCategoriesApi.create({ name });
      }
      setName('');
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setName(category.name);
    setError('');
  };

  const handleCancel = () => {
    setEditingId(null);
    setName('');
    setError('');
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await carCategoriesApi.delete(id);
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>Car Categories</h2>
        <span className="count-badge">{categories.length} total</span>
      </div>
      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit} className="form-row">
        <input
          type="text"
          placeholder="Category Name (e.g. SUV, Sedan)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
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
              <th>Id</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="3" className="empty-state">
                  No categories yet. Add one above.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id}>
                  <td>#{cat.id}</td>
                  <td>
                    <span className="category-pill">{cat.name}</span>
                  </td>
                  <td className="actions">
                    <button
                      type="button"
                      className="sm"
                      onClick={() => handleEdit(cat)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="sm danger"
                      onClick={() => handleDelete(cat.id)}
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
