import { useEffect, useState, useCallback } from 'react';
import {
  carCategoriesApi,
  carsApi,
  usersApi,
  getStoredUser,
  getToken,
  clearAuth,
} from './services/api';
import CarCategoryCrud from './components/CarCategoryCrud';
import CarCrud from './components/CarCrud';
import UserCrud from './components/UserCrud';
import Login from './components/Login';
import './App.css';

export default function App() {
  const [user, setUser] = useState(() => (getToken() ? getStoredUser() : null));
  const [categories, setCategories] = useState([]);
  const [cars, setCars] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  const isAdmin = user?.roles?.includes('ADMIN');

  const loadData = useCallback(async () => {
    if (!user) return;
    setError('');
    try {
      const [catsData, carsData] = await Promise.all([
        carCategoriesApi.getAll(),
        carsApi.getAll(),
      ]);
      setCategories(catsData);
      setCars(carsData);

      if (user.roles?.includes('ADMIN')) {
        const usersData = await usersApi.getAll();
        setUsers(usersData);
      } else {
        setUsers([]);
      }
    } catch (err) {
      setError(`Failed to load data from API: ${err.message}`);
    }
  }, [user]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    setCategories([]);
    setCars([]);
    setUsers([]);
  };

  if (!user) {
    return (
      <div className="app-shell">
        <header className="topbar">
          <div className="topbar-inner">
            <div>
              <h1>RentCars Fleet Manager</h1>
              <p>Sign in to manage vehicle categories and your rental fleet</p>
            </div>
          </div>
        </header>
        <Login onLoginSuccess={setUser} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div>
            <h1>RentCars Fleet Manager</h1>
            <p>
              Signed in as <strong>{user.email}</strong> ({user.roles?.join(', ')})
            </p>
          </div>
          <div className="stats">
            <span className="stat-pill">{categories.length} Categories</span>
            <span className="stat-pill">{cars.length} Cars</span>
            <button type="button" className="secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {error && <div className="error">{error}</div>}
        <div className="grid">
          <CarCategoryCrud categories={categories} onRefresh={loadData} />
          <CarCrud cars={cars} categories={categories} onRefresh={loadData} />
          {isAdmin && <UserCrud users={users} onRefresh={loadData} />}
        </div>
      </main>
    </div>
  );
}
