// src/components/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const allLinks = [
  { to: '/dashboard', label: '🏠 Dashboard', roles: ['admin', 'teacher'] },
  { to: '/students',  label: '👥 Students',  roles: ['admin', 'teacher'] },
  { to: '/subjects',  label: '📚 Subjects',  roles: ['admin', 'teacher'] },
  { to: '/marks',     label: '✏️ Enter Marks', roles: ['admin', 'teacher'] },
  { to: '/results',   label: '📊 My Results', roles: ['student'] },
];

export default function Sidebar() {
  const { user } = useAuth();

  const links = allLinks.filter(l => l.roles.includes(user?.role));

  return (
    <div style={styles.sidebar}>
      <div style={styles.brand}>📘 GradeMS</div>
      <nav>
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              ...styles.link,
              ...(isActive ? styles.activeLink : {}),
            })}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    width: 200, flexShrink: 0, background: '#fff',
    border: '1px solid #E2E8F0', borderRadius: 10,
    padding: '20px 12px', marginRight: 20,
    alignSelf: 'flex-start', minHeight: '100vh',
  },
  brand: {
    fontSize: 16, fontWeight: 700, color: '#1E293B',
    marginBottom: 24, paddingLeft: 8,
  },
  link: {
    display: 'block', padding: '9px 12px', borderRadius: 8,
    fontSize: 13, color: '#64748B', textDecoration: 'none',
    marginBottom: 4, transition: 'all .15s',
  },
  activeLink: {
    background: '#EFF6FF', color: '#2563EB', fontWeight: 600,
  },
};