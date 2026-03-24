import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiHome, FiCheckSquare, FiTrendingUp, FiBook, FiDollarSign, FiFileText, FiBell, FiAward, FiMenu, FiX } from 'react-icons/fi'
import './Sidebar.css'

const menuItems = [
  { path: '/', label: 'Dashboard', icon: FiHome },
  { path: '/tasks', label: 'Tarefas', icon: FiCheckSquare },
  { path: '/habits', label: 'Hábitos', icon: FiTrendingUp },
  { path: '/studies', label: 'Estudos', icon: FiBook },
  { path: '/finances', label: 'Finanças', icon: FiDollarSign },
  { path: '/notes', label: 'Notas', icon: FiFileText },
  { path: '/gamification', label: 'Gamificação', icon: FiAward },
]

export const Sidebar = () => {
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const toggleSidebar = () => setIsOpen(!isOpen)

  return (
    <>
      <button className="mobile-menu-btn" onClick={toggleSidebar}>
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h1>🎯 Focus Life</h1>
          <button className="close-btn" onClick={toggleSidebar}>
            <FiX size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`nav-item ${location.pathname === path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p className="text-sm">© 2026 Focus Life</p>
        </div>
      </aside>
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar} />}
    </>
  )
}
