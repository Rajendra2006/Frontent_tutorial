// // src/context/AuthContext.jsx
// import { createContext, useContext, useState, useEffect } from 'react';

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const stored = localStorage.getItem('user');
//     if (stored) setUser(JSON.parse(stored));
//   }, []);

//   const login = (userData, token) => {
//     localStorage.setItem('token', token);
//     localStorage.setItem('user', JSON.stringify(userData));
//     setUser(userData);
//   };

//   const logout = () => {
//     localStorage.clear();
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);


// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// ── Mock users (remove these once Django backend is ready) ──
const MOCK_USERS = [
  { id: 1, name: 'Ram Bahadur',  email: 'teacher@test.com', password: '1234', role: 'teacher' },
  { id: 2, name: 'Sita Sharma',  email: 'student@test.com', password: '1234', role: 'student', student_id: 1 },
  { id: 3, name: 'Admin User',   email: 'admin@test.com',   password: '1234', role: 'admin' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  // ── Mock login function (bypasses API) ──
  const mockLogin = (email, password) => {
    const found = MOCK_USERS.find(
      u => u.email === email && u.password === password
    );
    if (!found) return { success: false, message: 'Invalid email or password' };

    const { password: _, ...userData } = found; // strip password before storing
    login(userData, 'mock-jwt-token-' + userData.role);
    return { success: true, role: userData.role };
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, mockLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);