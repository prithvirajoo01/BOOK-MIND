
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import App from './App.jsx'
import Auth from './Auth.jsx'
import Dashboard from './Dashboard.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
import Library from './Library.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/BOOK-MIND">
      <Routes>
        <Route path="/" element={<App />} />

        <Route
          path="/login"
          element={<Auth mode="login" />}
        />
<Route
  path="/Library"
  element={
    <ProtectedRoute>
      <Library />
    </ProtectedRoute>
  }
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
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
