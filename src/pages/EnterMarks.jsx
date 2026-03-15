// src/pages/EnterMarks.jsx
import { useState, useEffect } from 'react';
import API from '../api/axios';
import Sidebar from '../pages/Sidebar';
import Navbar  from '../pages/Navbar';

export default function EnterMarks() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm]         = useState({ student: '', subject: '', theory: '', practical: '' });
  const [result, setResult]     = useState(null);
  const [msg, setMsg]           = useState('');

  useEffect(() => {
    API.get('/students/').then(r => setStudents(r.data));
    API.get('/subjects/').then(r => setSubjects(r.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/marks/', {
        student:   parseInt(form.student),
        subject:   parseInt(form.subject),
        theory:    parseInt(form.theory),
        practical: parseInt(form.practical),
      });
      setResult(data);
      setMsg(`Saved! Grade: ${data.grade}`);
      setForm({ student: '', subject: '', theory: '', practical: '' });
    } catch (err) {
      setMsg(err.response?.data?.detail || 'Error saving marks');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F8FAFC', fontFamily: 'Segoe UI, sans-serif' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 24 }}>
        <Navbar title="Enter Marks" />
        <div style={{ background: '#fff', borderRadius: 10, padding: 28,
                      border: '1px solid #E2E8F0', maxWidth: 520 }}>
          <h3 style={{ marginBottom: 20, color: '#1E293B' }}>Mark Entry Form</h3>
          <form onSubmit={handleSubmit}>
            {[
              { label: 'Student', id: 'student', type: 'select', options: students, valKey: 'id', labelKey: 'name' },
              { label: 'Subject', id: 'subject', type: 'select', options: subjects, valKey: 'id', labelKey: 'name' },
            ].map(({ label, id, options, valKey, labelKey }) => (
              <div key={id} style={{ marginBottom: 16 }}>
                <label style={lStyle}>{label}</label>
                <select style={iStyle} value={form[id]}
                  onChange={(e) => setForm({ ...form, [id]: e.target.value })} required>
                  <option value="">Select {label}</option>
                  {options.map((o) => (
                    <option key={o[valKey]} value={o[valKey]}>{o[labelKey]}</option>
                  ))}
                </select>
              </div>
            ))}
            {[
              { label: 'Theory Marks (0–80)',    id: 'theory',    max: 80 },
              { label: 'Practical Marks (0–20)', id: 'practical', max: 20 },
            ].map(({ label, id, max }) => (
              <div key={id} style={{ marginBottom: 16 }}>
                <label style={lStyle}>{label}</label>
                <input style={iStyle} type="number" min="0" max={max}
                  value={form[id]} onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                  placeholder={`0–${max}`} required />
              </div>
            ))}
            {msg && (
              <p style={{ color: msg.startsWith('Saved') ? '#059669' : '#EF4444',
                          fontSize: 13, marginBottom: 12 }}>{msg}</p>
            )}
            <button type="submit" style={{ padding: '10px 24px', background: '#2563EB',
              color: '#fff', border: 'none', borderRadius: 8, fontSize: 14, cursor: 'pointer' }}>
              Save Marks
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const lStyle = { display: 'block', fontSize: 13, color: '#374151', marginBottom: 5 };
const iStyle = { width: '100%', padding: '9px 12px', border: '1px solid #E2E8F0',
                 borderRadius: 8, fontSize: 14, boxSizing: 'border-box' };