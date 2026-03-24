import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiTrendingUp, FiCheckCircle, FiBarChart2, FiZap } from 'react-icons/fi'
import { Card, CardBody } from '../components'
import { useTasks, useHabits, useUser, useFinances } from '../hooks'
import './Dashboard.css'

export default function Dashboard() {
  const { tasks } = useTasks()
  const { habits } = useHabits()
  const { user } = useUser()
  const { finances, getTotalBalance } = useFinances()

  const completedTasks = tasks.filter(t => t.completed).length
  const totalBalance = getTotalBalance()
  const habitsCompleted = habits.filter(h => h.lastCompleted === new Date().toDateString()).length

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  }

  return (
    <motion.div
      className="dashboard"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div className="dashboard-header" variants={itemVariants}>
        <div>
          <h1>Bem-vindo de volta! 👋</h1>
          <p className="text-gray">
            {new Date().toLocaleDateString('pt-BR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div className="stats-grid" variants={itemVariants}>
        <StatCard
          icon={FiCheckCircle}
          title="Tarefas Concluídas"
          value={completedTasks}
          total={tasks.length}
          color="#10B981"
        />
        <StatCard
          icon={FiTrendingUp}
          title="Hábitos Hoje"
          value={habitsCompleted}
          total={habits.length}
          color="#F59E0B"
        />
        <StatCard
          icon={FiBarChart2}
          title="Saldo"
          value={`R$ ${totalBalance.toFixed(2)}`}
          color="#3B82F6"
        />
        <StatCard
          icon={FiZap}
          title="Nível"
          value={user.level}
          color="#6C63FF"
        />
      </motion.div>

      {/* Main Content */}
      <div className="dashboard-grid">
        <motion.div variants={itemVariants}>
          <Card>
            <CardBody>
              <h3 className="text-lg font-semibold mb-4">🎯 Próximas Tarefas</h3>
              <div className="task-list">
                {tasks
                  .filter(t => !t.completed)
                  .slice(0, 5)
                  .map(task => (
                    <div key={task.id} className="task-item">
                      <div>
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-gray">
                          Prioridade: {task.priority || 'Normal'}
                        </p>
                      </div>
                    </div>
                  ))}
                {tasks.filter(t => !t.completed).length === 0 && (
                  <p className="text-center text-gray">Nenhuma tarefa pendente! 🎉</p>
                )}
              </div>
            </CardBody>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardBody>
              <h3 className="text-lg font-semibold mb-4">📊 Hábitos Diários</h3>
              <div className="habits-list">
                {habits.map(habit => {
                  const completed = habit.lastCompleted === new Date().toDateString()
                  return (
                    <div key={habit.id} className={`habit-item ${completed ? 'completed' : ''}`}>
                      <div>
                        <p className="font-medium">{habit.name}</p>
                        <p className="text-sm text-gray">Streak: {habit.streak} dias 🔥</p>
                      </div>
                      <div className={`status ${completed ? 'success' : ''}`}>
                        {completed ? '✓' : '○'}
                      </div>
                    </div>
                  )
                })}
                {habits.length === 0 && (
                  <p className="text-center text-gray">Nenhum hábito ainda</p>
                )}
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>

      {/* Gamification Info */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardBody>
            <div className="gamification-info">
              <div>
                <h3 className="text-lg font-semibold">🏆 Seu Progresso</h3>
                <p className="text-gray mt-2">
                  Você tem <strong>{user.xp} XP</strong> acumulados
                </p>
              </div>
              <div className="xp-bar">
                <div className="xp-fill" style={{ width: `${(user.xp % 500) / 5}%` }} />
              </div>
              <p className="text-sm text-gray mt-2">
                {500 - (user.xp % 500)} XP para o próximo nível
              </p>
            </div>
          </CardBody>
        </Card>
      </motion.div>
    </motion.div>
  )
}

function StatCard({ icon: Icon, title, value, total, color }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="stat-card">
        <CardBody>
          <div className="stat-content">
            <div className="stat-icon" style={{ backgroundColor: color }}>
              <Icon size={24} color="white" />
            </div>
            <div className
="stat-text">
              <p className="text-gray">{title}</p>
              <h3 className="text-xl font-bold">{value}</h3>
              {total !== undefined && (
                <p className="text-sm text-gray">de {total} total</p>
              )}
            </div>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  )
}
