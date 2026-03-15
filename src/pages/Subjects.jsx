// src/pages/Subjects.jsx
import { useEffect, useState } from 'react';
import API from '../api/axios';
import Sidebar from '../pages/Sidebar';
import Navbar  from '../pages/Navbar';

const empty = { name: '', code: '', full_marks: 100, pass_marks: 40, credit_hours: 3 };

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [form, setForm]         = useState(empty);
  const [editId, setEditId]     = useState(null);
  const [msg, setMsg]           = useState('');

  const load = () => API.get('/subjects/').then(r => setSubjects(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/subjects/${editId}/`, form);
        setMsg('Subject updated.');
      } else {
        await API.post('/subjects/', form);
        setMsg('Subject added.');
      }
      setForm(empty);
      setEditId(null);
      load();
    } catch (err) {
      setMsg(err.response?.data?.code?.[0] || 'Error saving subject.');
    }
  };

  const handleEdit = (s) => {
    setEditId(s.id);
    setForm({ name: s.name, code: s.code,
              full_marks: s.full_marks, pass_marks: s.pass_marks,
              credit_hours: s.credit_hours });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this subject?')) return;
    await API.delete(`/subjects/${id}/`);
    load();
  };

  const fields = [
    { key: 'name',         label: 'Subject Name', type: 'text',   placeholder: 'e.g. Data Structures' },
    { key: 'code',         label: 'Subject Code', type: 'text',   placeholder: 'e.g. CT501' },
    { key: 'full_marks',   label: 'Full Marks',   type: 'number', placeholder: '100' },
    { key: 'pass_marks',   label: 'Pass Marks',   type: 'number', placeholder: '40' },
    { key: 'credit_hours', label: 'Credit Hours', type: 'number', placeholder: '3' },
  ];

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <Navbar title="Subjects" />

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>{editId ? 'Edit Subject' : 'Add New Subject'}</h3>
          <form onSubmit={handleSubmit} style={styles.formGrid}>
            {fields.map(f => (
              <div key={f.key}>
                <label style={lStyle}>{f.label}</label>
                <input
                  style={iStyle}
                  type={f.type}
                  placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  required
                />
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
              <button type="submit" style={styles.btnPrimary}>
                {editId ? 'Update' : 'Add Subject'}
              </button>
              {editId && (
                <button type="button" style={styles.btnSecondary}
                  onClick={() => { setEditId(null); setForm(empty); }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
          {msg && <p style={{ color: '#059669', fontSize: 13, marginTop: 10 }}>{msg}</p>}
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>All Subjects ({subjects.length})</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                {['Subject Name','Code','Full Marks','Pass Marks','Credit Hours','Actions'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {subjects.map(s => (
                <tr key={s.id} style={styles.tr}>
                  <td style={styles.td}>{s.name}</td>
                  <td style={styles.td}><code>{s.code}</code></td>
                  <td style={{ ...styles.td, textAlign: 'center' }}>{s.full_marks}</td>
                  <td style={{ ...styles.td, textAlign: 'center' }}>{s.pass_marks}</td>
                  <td style={{ ...styles.td, textAlign: 'center' }}>{s.credit_hours}</td>
                  <td style={styles.td}>
                    <button style={styles.btnEdit} onClick={() => handleEdit(s)}>Edit</button>
                    <button style={styles.btnDel}  onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {subjects.length === 0 && (
                <tr><td colSpan={6} style={{ ...styles.td, textAlign: 'center', color: '#94A3B8' }}>
                  No subjects yet.
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const lStyle = { display: 'block', fontSize: 13, color: '#374151', marginBottom: 4 };
const iStyle = {
  width: '100%', padding: '8px 10px', border: '1px solid #E2E8F0',
  borderRadius: 8, fontSize: 13, boxSizing: 'border-box',
};
const styles = {
  layout:    { display: 'flex', minHeight: '100vh', background: '#F8FAFC', fontFamily: 'Segoe UI, sans-serif' },
  main:      { flex: 1, padding: 24 },
  card:      { background: '#fff', borderRadius: 10, padding: 20, border: '1px solid #E2E8F0', marginBottom: 20 },
  cardTitle: { fontSize: 15, fontWeight: 600, color: '#1E293B', marginBottom: 16, marginTop: 0 },
  formGrid:  { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 },
  table:     { width: '100%', borderCollapse: 'collapse', fontSize: 13 },
  th:        { textAlign: 'left', padding: '8px 10px', color: '#64748B', fontWeight: 500, borderBottom: '1px solid #E2E8F0' },
  tr:        { borderBottom: '1px solid #F1F5F9' },
  td:        { padding: '10px 10px', color: '#374151' },
  btnPrimary:   { padding: '8px 18px', background: '#2563EB', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, cursor: 'pointer' },
  btnSecondary: { padding: '8px 18px', background: '#F1F5F9', color: '#374151', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 13, cursor: 'pointer' },
  btnEdit:   { marginRight: 6, padding: '4px 12px', background: '#EFF6FF', color: '#2563EB', border: '1px solid #BFDBFE', borderRadius: 6, fontSize: 12, cursor: 'pointer' },
  btnDel:    { padding: '4px 12px', background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA', borderRadius: 6, fontSize: 12, cursor: 'pointer' },
};
