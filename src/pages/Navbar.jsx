// src/components/Navbar.jsx
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.navbar}>
      <h2 style={styles.title}>{title}</h2>
      <div style={styles.right}>
        <span style={styles.name}>👤 {user?.name}</span>
        <span style={styles.role}>{user?.role}</span>
        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    background: '#fff', border: '1px solid #E2E8F0', borderRadius: 10,
    padding: '12px 20px', marginBottom: 24,
  },
  title:     { fontSize: 18, fontWeight: 600, color: '#1E293B', margin: 0 },
  right:     { display: 'flex', alignItems: 'center', gap: 12 },
  name:      { fontSize: 14, color: '#374151' },
  role:      {
    fontSize: 11, background: '#EFF6FF', color: '#2563EB',
    padding: '3px 10px', borderRadius: 20, fontWeight: 500,
    textTransform: 'capitalize',
  },
  logoutBtn: {
    padding: '6px 14px', background: '#FEF2F2', color: '#DC2626',
    border: '1px solid #FECACA', borderRadius: 8,
    fontSize: 13, cursor: 'pointer', fontWeight: 500,
  },
};