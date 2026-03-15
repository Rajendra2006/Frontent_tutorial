// src/pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import API from '../api/axios';
import Sidebar from '../pages/Sidebar';
import Navbar  from '../pages/Navbar';

export default function Dashboard() {
  const [stats, setStats]   = useState({ students: 0, subjects: 0, passRate: 0, avgGpa: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    API.get('/dashboard/stats/').then(r => setStats(r.data));
    API.get('/marks/?limit=5').then(r => setRecent(r.data.results || r.data));
  }, []);

  const gradeColor = (g) => (['F'].includes(g) ? '#EF4444' : '#10B981');

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <Navbar title="Dashboard" />

        <div style={styles.statsGrid}>
          {[
            { label: 'Total Students', value: stats.students, color: '#2563EB' },
            { label: 'Subjects',       value: stats.subjects,  color: '#7C3AED' },
            { label: 'Pass Rate',      value: `${stats.passRate}%`, color: '#059669' },
            { label: 'Avg GPA',        value: stats.avgGpa,   color: '#D97706' },
          ].map((s) => (
            <div key={s.label} style={styles.statCard}>
              <p style={styles.statLabel}>{s.label}</p>
              <p style={{ ...styles.statValue, color: s.color }}>{s.value}</p>
            </div>
          ))}
        </div>

        <div style={styles.tableCard}>
          <h3 style={styles.tableTitle}>Recent Mark Entries</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                {['Student','Subject','Theory','Practical','Grade','Status'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recent.map((m) => (
                <tr key={m.id} style={styles.tr}>
                  <td style={styles.td}>{m.student_name}</td>
                  <td style={styles.td}>{m.subject_name}</td>
                  <td style={styles.td}>{m.theory}</td>
                  <td style={styles.td}>{m.practical}</td>
                  <td style={{ ...styles.td, fontWeight: 600 }}>{m.grade}</td>
                  <td style={styles.td}>
                    <span style={{ ...styles.badge,
                      background: m.grade === 'F' ? '#FEE2E2' : '#D1FAE5',
                      color:      m.grade === 'F' ? '#991B1B' : '#065F46' }}>
                      {m.grade === 'F' ? 'Fail' : 'Pass'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout:    { display: 'flex', minHeight: '100vh', fontFamily: 'Segoe UI, sans-serif', background: '#F8FAFC' },
  main:      { flex: 1, padding: 24 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 },
  statCard:  { background: '#fff', borderRadius: 10, padding: '16px 20px',
               border: '1px solid #E2E8F0' },
  statLabel: { fontSize: 12, color: '#64748B', marginBottom: 6 },
  statValue: { fontSize: 26, fontWeight: 600, margin: 0 },
  tableCard: { background: '#fff', borderRadius: 10, padding: 20, border: '1px solid #E2E8F0' },
  tableTitle:{ fontSize: 15, fontWeight: 600, marginBottom: 14, color: '#1E293B' },
  table:     { width: '100%', borderCollapse: 'collapse', fontSize: 13 },
  th:        { textAlign: 'left', padding: '8px 10px', color: '#64748B',
               fontWeight: 500, borderBottom: '1px solid #E2E8F0' },
  tr:        { borderBottom: '1px solid #F1F5F9' },
  td:        { padding: '10px 10px', color: '#374151' },
  badge:     { padding: '3px 10px', borderRadius: 5, fontSize: 11, fontWeight: 500 },
};