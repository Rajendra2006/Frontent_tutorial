// src/pages/Students.jsx
import { useEffect, useState } from 'react';
import API from '../api/axios';
import Sidebar from '../pages/Sidebar';
import Navbar  from '../pages/Navbar';

const empty = { name: '', roll_no: '', semester: '', section: '', email: '' };

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm]         = useState(empty);
  const [editId, setEditId]     = useState(null);
  const [msg, setMsg]           = useState('');

  const load = () => API.get('/students/').then(r => setStudents(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/students/${editId}/`, form);
        setMsg('Student updated.');
      } else {
        await API.post('/students/', form);
        setMsg('Student added.');
      }
      setForm(empty);
      setEditId(null);
      load();
    } catch (err) {
      setMsg(err.response?.data?.roll_no?.[0] || 'Error saving student.');
    }
  };

  const handleEdit = (s) => {
    setEditId(s.id);
    setForm({ name: s.name, roll_no: s.roll_no,
              semester: s.semester, section: s.section, email: s.email });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student?')) return;
    await API.delete(`/students/${id}/`);
    load();
  };

  const fields = [
    { key: 'name',     label: 'Full Name',   type: 'text',   placeholder: 'e.g. Sita Sharma' },
    { key: 'roll_no',  label: 'Roll No.',     type: 'text',   placeholder: 'e.g. BCT001' },
    { key: 'semester', label: 'Semester',     type: 'number', placeholder: '1–8' },
    { key: 'section',  label: 'Section',      type: 'text',   placeholder: 'e.g. A' },
    { key: 'email',    label: 'Email',        type: 'email',  placeholder: 'optional' },
  ];

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.main}>
        <Navbar title="Students" />

        {/* Form */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>{editId ? 'Edit Student' : 'Add New Student'}</h3>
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
                  required={f.key !== 'section' && f.key !== 'email'}
                />
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
              <button type="submit" style={styles.btnPrimary}>
                {editId ? 'Update' : 'Add Student'}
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

        {/* Table */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>All Students ({students.length})</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                {['Name','Roll No.','Semester','Section','Email','Actions'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map(s => (
                <tr key={s.id} style={styles.tr}>
                  <td style={styles.td}>{s.name}</td>
                  <td style={styles.td}>{s.roll_no}</td>
                  <td style={styles.td}>{s.semester}</td>
                  <td style={styles.td}>{s.section || '—'}</td>
                  <td style={styles.td}>{s.email || '—'}</td>
                  <td style={styles.td}>
                    <button style={styles.btnEdit} onClick={() => handleEdit(s)}>Edit</button>
                    <button style={styles.btnDel}  onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr><td colSpan={6} style={{ ...styles.td, textAlign: 'center', color: '#94A3B8' }}>
                  No students yet.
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