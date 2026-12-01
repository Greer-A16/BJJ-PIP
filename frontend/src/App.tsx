import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/pages/login/Login'
import Dashboard from './components/pages/Dashboard/Dashboard';
import AppLayout from './components/layout/AppLayout';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path='/'
          element={<Navigate to="/login" replace />}
        />
        <Route
          path='/login'
          element={<Login />}
        />
        <Route element={<AppLayout/>}>
          <Route
            path='/dashboard'
            element={<Dashboard />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
