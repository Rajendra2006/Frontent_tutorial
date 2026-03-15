// import axios from 'axios';

// const API = axios.create({
//   baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
// });

// // Attach token to every request automatically
// API.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// // Auto-logout on 401
// API.interceptors.response.use(
//   (res) => res,
//   (err) => {
//     if (err.response?.status === 401) {
//       localStorage.clear();
//       window.location.href = '/login';
//     }
//     return Promise.reject(err);
//   }
// );

// export default API;


// src/api/axios.js
import axios from 'axios';

const USE_MOCK = true; // flip to false when Django is ready

// ── Mock data for all pages ──
const MOCK_DATA = {
  '/dashboard/stats/': {
    students: 24, subjects: 8, passRate: 87.5, avgGpa: 3.1
  },
  '/students/': [
    { id: 1, name: 'Sita Sharma',  roll_no: 'BCT001', semester: 5, section: 'A', email: 'sita@test.com' },
    { id: 2, name: 'Ram Khatri',   roll_no: 'BCT002', semester: 5, section: 'A', email: 'ram@test.com'  },
    { id: 3, name: 'Anita Thapa',  roll_no: 'BCT003', semester: 5, section: 'B', email: 'anita@test.com'},
    { id: 4, name: 'Bibek Gurung', roll_no: 'BCT004', semester: 5, section: 'B', email: ''              },
  ],
  '/subjects/': [
    { id: 1, name: 'Data Structures & Algorithms', code: 'CT501', full_marks: 100, pass_marks: 40, credit_hours: 3 },
    { id: 2, name: 'Computer Networks',            code: 'CT502', full_marks: 100, pass_marks: 40, credit_hours: 3 },
    { id: 3, name: 'Operating System',             code: 'CT503', full_marks: 100, pass_marks: 40, credit_hours: 3 },
    { id: 4, name: 'Database Management System',   code: 'CT504', full_marks: 100, pass_marks: 40, credit_hours: 3 },
  ],
  '/marks/': [
    { id: 1, student: 1, student_name: 'Sita Sharma',  subject: 1, subject_name: 'Data Structures', theory: 62, practical: 24, total: 86, grade: 'A'  },
    { id: 2, student: 2, student_name: 'Ram Khatri',   subject: 2, subject_name: 'Computer Networks', theory: 38, practical: 12, total: 50, grade: 'C+' },
    { id: 3, student: 3, student_name: 'Anita Thapa',  subject: 3, subject_name: 'Operating System',  theory: 71, practical: 28, total: 99, grade: 'A+' },
    { id: 4, student: 4, student_name: 'Bibek Gurung', subject: 1, subject_name: 'Data Structures',   theory: 30, practical: 8,  total: 38, grade: 'F'  },
  ],
  '/marks/report/1/': {
    marks: [
      { subject: 'Data Structures', credit_hours: 3, theory: 62, practical: 24, total: 86, grade: 'A',  pass_marks: 40 },
      { subject: 'Computer Networks', credit_hours: 3, theory: 55, practical: 18, total: 73, grade: 'B+', pass_marks: 40 },
      { subject: 'Operating System',  credit_hours: 3, theory: 48, practical: 20, total: 68, grade: 'B',  pass_marks: 40 },
    ],
    gpa: 3.33,
    total_credits: 9,
  },
};

// ── Mock API instance ──
const mockAPI = {
  get: (url) => {
    const key = Object.keys(MOCK_DATA).find(k => url.startsWith(k));
    const data = key ? MOCK_DATA[key] : [];
    return Promise.resolve({ data });
  },
  post: (url, body) => {
    console.log('MOCK POST', url, body);
    return Promise.resolve({ data: { ...body, id: Date.now(), grade: 'B+' } });
  },
  put: (url, body) => {
    console.log('MOCK PUT', url, body);
    return Promise.resolve({ data: body });
  },
  delete: (url) => {
    console.log('MOCK DELETE', url);
    return Promise.resolve({ data: {} });
  },
};

// ── Real Axios instance ──
const realAPI = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
});

realAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

realAPI.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default USE_MOCK ? mockAPI : realAPI;