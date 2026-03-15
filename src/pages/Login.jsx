// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Set this to false once your Django backend is running
const USE_MOCK = true;

export default function Login() {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { mockLogin, login }  = useAuth();
  const navigate              = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (USE_MOCK) {
      // ── Mock path (no backend needed) ──
      const result = mockLogin(form.email, form.password);
      if (result.success) {
        navigate(result.role === 'student' ? '/results' : '/dashboard');
      } else {
        setError(result.message);
      }
      setLoading(false);
      return;
    }

    // ── Real API path (uncomment when Django is ready) ──
    try {
      const res = await fetch('http://localhost:8000/api/auth/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        login({ name: data.name, role: data.role, student_id: data.student_id }, data.access);
        navigate(data.role === 'student' ? '/results' : '/dashboard');
      } else {
        setError(data.detail || 'Login failed');
      }
    } catch {
      setError('Cannot connect to server. Is Django running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>📘 GradeMS</h1>
        <p style={styles.subtitle}>Student Grade Management System</p>

        {/* Mock credentials hint box */}
        {USE_MOCK && (
          <div style={styles.hintBox}>
            <p style={styles.hintTitle}>Test credentials</p>
            <p style={styles.hintRow}><strong>Teacher:</strong> teacher@test.com / 1234</p>
            <p style={styles.hintRow}><strong>Student:</strong> student@test.com / 1234</p>
            <p style={styles.hintRow}><strong>Admin:</strong>   admin@test.com   / 1234</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input
            style={styles.input}
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />
          <label style={styles.label}>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            required
          />
          {error && <p style={styles.error}>{error}</p>}
          <button style={styles.btnPrimary} type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page:       { minHeight: '100vh', background: '#F1F5F9', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Segoe UI, sans-serif' },
  card:       { background: '#fff', borderRadius: 12, padding: 40,
                width: 400, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  title:      { fontSize: 22, fontWeight: 600, color: '#1E293B', marginBottom: 4 },
  subtitle:   { fontSize: 14, color: '#64748B', marginBottom: 20 },
  hintBox:    { background: '#F0FDF4', border: '1px solid #BBF7D0',
                borderRadius: 8, padding: '12px 16px', marginBottom: 20 },
  hintTitle:  { fontSize: 12, fontWeight: 600, color: '#166534',
                marginBottom: 6, marginTop: 0 },
  hintRow:    { fontSize: 12, color: '#166534', margin: '2px 0' },
  label:      { display: 'block', fontSize: 13, color: '#374151', marginBottom: 4 },
  input:      { width: '100%', padding: '10px 12px', border: '1px solid #E2E8F0',
                borderRadius: 8, fontSize: 14, marginBottom: 14,
                boxSizing: 'border-box', outline: 'none' },
  error:      { color: '#EF4444', fontSize: 13, marginBottom: 10 },
  btnPrimary: { width: '100%', padding: 11, background: '#2563EB', color: '#fff',
                border: 'none', borderRadius: 8, fontSize: 14,
                fontWeight: 500, cursor: 'pointer' },
};