import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import { AuthProvider, useAuth } from './contexts/AuthContext'
import { Sidebar, TopBar } from './components'
import Login from './pages/Login'
import Plans from './pages/Plans'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Habits from './pages/Habits'
import Studies from './pages/Studies'
import Finances from './pages/Finances'
import Notes from './pages/Notes'
import Gamification from './pages/Gamification'

import { useTheme } from './hooks'
import './App.css'

// Componente para rotas protegidas
function ProtectedRoute({ children }) {
  const { user, loading, planExpired } = useAuth()

  if (loading) {
    return <div className="app-loading">Carregando...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (planExpired) {
    return <Navigate to="/plans" replace />
  }

  return children
}

// Componente para o layout principal
function AppLayout() {
  const { theme } = useTheme()

  useEffect(() => {
    const htmlElement = document.documentElement
    htmlElement.setAttribute('data-theme', theme)
    
    if (theme === 'dark') {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [theme])

  return (
    <div className="app-container">
      <Sidebar />
      <div className="app-main">
        <TopBar title="Focus Life" />
        <main className="app-content">
          <Routes>
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
            <Route path="/habits" element={<ProtectedRoute><Habits /></ProtectedRoute>} />
            <Route path="/studies" element={<ProtectedRoute><Studies /></ProtectedRoute>} />
            <Route path="/finances" element={<ProtectedRoute><Finances /></ProtectedRoute>} />
            <Route path="/notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
            <Route path="/gamification" element={<ProtectedRoute><Gamification /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

// Componente principal
function AppContent() {
  const { user, loading, planExpired } = useAuth()

  if (loading) {
    return <div className="app-loading">Carregando...</div>
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  if (planExpired) {
    return (
      <Routes>
        <Route path="/plans" element={<Plans />} />
        <Route path="/logout" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/plans" replace />} />
      </Routes>
    )
  }

  return <AppLayout />
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
        />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
