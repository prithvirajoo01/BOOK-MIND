
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'

import App from './App.jsx'
import Auth from './Auth.jsx'
import Dashboard from './Dashboard.jsx'
import Library from './Library.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'

import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />} />

        <Route
          path="/login"
          element={<Auth mode="login" />}
        />

        <Route
          path="/signup"
          element={<Auth mode="signup" />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/library"
          element={
            <ProtectedRoute>
              <Library />
            </ProtectedRoute>
          }
        />
      </Routes>
    </HashRouter>
  </StrictMode>,
)
