// Login.jsx
import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../AuthContext';
import styles from './style.module.scss';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  // שליפת הפונקציה login מהקונטקסט
  const { login } = useContext(AuthContext);

  const BASE_URL = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await axios.post(`${BASE_URL}/login`, { email, password });
      const token = response.data.token;
      
      // ניתן לעדכן גם מידע נוסף על המשתמש אם השרת מחזיר אותו
      // לדוגמה: const userData = response.data.user;
      
      // קריאה לפונקציית login מהקונטקסט
      login(token /*, userData*/);
      
      setLoading(false);
      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      setError('ההתחברות נכשלה. בדוק את פרטי ההתחברות.');
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <form onSubmit={handleSubmit} className={styles.loginForm}>
        <h2>התחברות</h2>
        {error && <div className={styles.error}>{error}</div>}
        <div className={styles.formGroup}>
          <label htmlFor="email">אימייל:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="example@mail.com"
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="password">סיסמה:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="הזן סיסמה"
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'מתחבר...' : 'התחבר'}
        </button>
      </form>
    </div>
  );
}
