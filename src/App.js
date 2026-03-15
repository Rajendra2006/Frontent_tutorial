// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login      from './pages/Login';
import Dashboard  from './pages/Dashboard';
import Students   from './pages/Students';
import Subjects   from './pages/Subjects';
import EnterMarks from './pages/EnterMarks';
import Results    from './pages/Results';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard"   element={<Dashboard />} />
            <Route element={<ProtectedRoute roles={['teacher','admin']} />}>
              <Route path="/students"   element={<Students />} /> 
              <Route path="/subjects"   element={<Subjects />} />
              <Route path="/marks"      element={<EnterMarks />} />
            </Route>
            <Route path="/results"    element={<Results />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}