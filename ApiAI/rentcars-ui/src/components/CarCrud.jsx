import { useState } from 'react';
import { carsApi } from '../services/api';

export default function CarCrud({ cars, categories, onRefresh }) {
  const [model, setModel] = useState('');
  const [plateNumber, setPlateNumber] = useState('');
  const [carCategoryId, setCarCategoryId] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = {
      model,
      plateNumber,
      carCategoryId: Number(carCategoryId),
    };

    try {
      if (editingId) {
        await carsApi.update(editingId, payload);
        setEditingId(null);
      } else {
        await carsApi.create(payload);
      }
      setModel('');
      setPlateNumber('');
      setCarCategoryId('');
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (car) => {
    setEditingId(car.id);
    setModel(car.model);
    setPlateNumber(car.plateNumber);
    setCarCategoryId(String(car.carCategoryId));
    setError('');
  };

  const handleCancel = () => {
    setEditingId(null);
    setModel('');
    setPlateNumber('');
    setCarCategoryId('');
    setError('');
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await carsApi.delete(id);
      onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>Cars</h2>
        <span className="count-badge">{cars.length} total</span>
      </div>
      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit} className="form-row">
        <input
          type="text"
          placeholder="Model (e.g. Toyota Corolla)"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Plate Number"
          value={plateNumber}
          onChange={(e) => setPlateNumber(e.target.value)}
          required
        />
        <select
          value={carCategoryId}
          onChange={(e) => setCarCategoryId(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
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
              <th>Model</th>
              <th>Plate</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-state">
                  No cars yet. Add one above.
                </td>
              </tr>
            ) : (
              cars.map((car) => (
                <tr key={car.id}>
                  <td>#{car.id}</td>
                  <td>
                    <strong>{car.model}</strong>
                  </td>
                  <td>
                    <span className="plate-code">{car.plateNumber}</span>
                  </td>
                  <td>
                    <span className="category-pill">
                      {car.carCategoryName ?? car.carCategoryId}
                    </span>
                  </td>
                  <td className="actions">
                    <button
                      type="button"
                      className="sm"
                      onClick={() => handleEdit(car)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="sm danger"
                      onClick={() => handleDelete(car.id)}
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
