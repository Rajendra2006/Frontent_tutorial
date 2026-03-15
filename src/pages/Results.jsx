// src/pages/Results.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import Navbar from '../pages/Navbar';

export default function Results() {
  const { user } = useAuth();
  const [report, setReport] = useState(null);

  useEffect(() => {
    const id = user?.student_id;
    if (id) API.get(`/marks/report/${id}/`).then(r => setReport(r.data));
  }, [user]);

  if (!report) return <div style={{ padding: 40 }}>Loading results...</div>;

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', padding: 24, background: '#F8FAFC', minHeight: '100vh' }}>
      <Navbar title="My Results" />

      <div style={{ background: '#fff', borderRadius: 10, padding: 24,
                    border: '1px solid #E2E8F0', maxWidth: 760 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h2 style={{ color: '#1E293B', margin: 0 }}>{user.name}</h2>
            <p style={{ color: '#64748B', fontSize: 13, margin: '4px 0 0' }}>
              Semester Result Sheet
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 12, color: '#64748B', margin: 0 }}>GPA</p>
            <p style={{ fontSize: 28, fontWeight: 700, color: '#2563EB', margin: 0 }}>{report.gpa}</p>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#F8FAFC' }}>
              {['Subject','Credit Hrs','Theory','Practical','Total','Grade','Status'].map(h => (
                <th key={h} style={{ padding: '9px 10px', textAlign: 'left',
                                     color: '#64748B', fontWeight: 500,
                                     borderBottom: '1px solid #E2E8F0' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {report.marks.map((m, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #F1F5F9' }}>
                <td style={{ padding: '10px 10px' }}>{m.subject}</td>
                <td style={{ padding: '10px 10px', textAlign: 'center' }}>{m.credit_hours}</td>
                <td style={{ padding: '10px 10px', textAlign: 'center' }}>{m.theory}</td>
                <td style={{ padding: '10px 10px', textAlign: 'center' }}>{m.practical}</td>
                <td style={{ padding: '10px 10px', textAlign: 'center', fontWeight: 600 }}>{m.total}</td>
                <td style={{ padding: '10px 10px', textAlign: 'center', fontWeight: 700 }}>{m.grade}</td>
                <td style={{ padding: '10px 10px' }}>
                  <span style={{ padding: '3px 10px', borderRadius: 5, fontSize: 11, fontWeight: 500,
                    background: m.grade === 'F' ? '#FEE2E2' : '#D1FAE5',
                    color:      m.grade === 'F' ? '#991B1B' : '#065F46' }}>
                    {m.grade === 'F' ? 'Fail' : 'Pass'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ marginTop: 16, padding: '12px 16px', background: '#EFF6FF',
                      borderRadius: 8, display: 'flex', gap: 32 }}>
          <div><span style={{ fontSize: 12, color: '#64748B' }}>Total Credits: </span>
               <strong>{report.total_credits}</strong></div>
          <div><span style={{ fontSize: 12, color: '#64748B' }}>GPA: </span>
               <strong style={{ color: '#2563EB' }}>{report.gpa}</strong></div>
          <div><span style={{ fontSize: 12, color: '#64748B' }}>Overall: </span>
               <strong style={{ color: parseFloat(report.gpa) >= 2.0 ? '#059669' : '#EF4444' }}>
                 {parseFloat(report.gpa) >= 2.0 ? 'PASS' : 'FAIL'}
               </strong></div>
        </div>
      </div>
    </div>
  );
}