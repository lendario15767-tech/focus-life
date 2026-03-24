import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiTrash2, FiEdit2, FiZap } from 'react-icons/fi'
import { Card, CardBody, Button, Input, Modal } from '../components'
import { useHabits, useUser } from '../hooks'
import { toast } from 'react-toastify'
import './Habits.css'

export default function Habits() {
  const { habits, addHabit, deleteHabit, completeHabit, updateHabit } = useHabits()
  const { addXP } = useUser()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    category: 'saúde',
    color: '#6C63FF',
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      toast.error('Nome do hábito é obrigatório')
      return
    }

    if (editingId) {
      updateHabit(editingId, formData)
      toast.success('Hábito atualizado!')
      setEditingId(null)
    } else {
      addHabit(formData)
      toast.success('Hábito criado!')
    }

    setFormData({ name: '', category: 'saúde', color: '#6C63FF' })
    setIsModalOpen(false)
  }

  const handleCompleteHabit = (id) => {
    const habit = habits.find(h => h.id === id)
    const today = new Date().toDateString()
    const alreadyCompleted = habit.completedDates.includes(today)

    if (!alreadyCompleted) {
      completeHabit(id)
      toast.success(`Hábito completado! Streak: ${habit.streak + 1} 🔥`)
      addXP(75)
    } else {
      toast.info('Você já completou este hábito hoje!')
    }
  }

  const categories = [
    { value: 'saúde', label: '💪 Saúde' },
    { value: 'estudo', label: '📚 Estudo' },
    { value: 'produtividade', label: '⚡ Produtividade' },
    { value: 'pessoal', label: '🎯 Pessoal' },
  ]

  return (
    <motion.div className="habits-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <div>
          <h1>📈 Hábitos</h1>
          <p className="text-gray">Construa e rastreie seus hábitos diários</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} variant="primary">
          <FiPlus /> Novo Hábito
        </Button>
      </div>

      {/* Calendar */}
      <Card>
        <CardBody>
          <h3 className="text-lg font-semibold mb-4">📅 Suas Atividades Recentes</h3>
          <p className="text-gray text-sm">
            Mantenha uma sequência consistente para construir hábitos duradouros
          </p>
        </CardBody>
      </Card>

      {/* Habits Grid */}
      <div className="habits-grid">
        {habits.length === 0 ? (
          <Card>
            <CardBody className="text-center py-8">
              <p className="text-gray">Nenhum hábito criado ainda</p>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="primary"
                className="mt-4"
              >
                Criar primeiro hábito
              </Button>
            </CardBody>
          </Card>
        ) : (
          habits.map((habit) => {
            const today = new Date().toDateString()
            const completed = habit.completedDates.includes(today)

            return (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className={`habit-card ${completed ? 'completed-today' : ''}`}>
                  <CardBody>
                    <div className="habit-header">
                      <h3
                        className="habit-name"
                        style={{
                          borderLeft: `4px solid ${habit.color}`,
                          paddingLeft: '1rem',
                        }}
                      >
                        {habit.name}
                      </h3>
                      <span className="habit-category">
                        {categories.find(c => c.value === habit.category)?.label}
                      </span>
                    </div>

                    <div className="habit-stats">
                      <div className="stat">
                        <span className="stat-label">Streak</span>
                        <span className="stat-value">
                          {habit.streak} <span className="fire">🔥</span>
                        </span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">Total</span>
                        <span className="stat-value">
                          {habit.completedDates.length}
                        </span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">Taxa</span>
                        <span className="stat-value">
                          {Math.round(
                            (habit.completedDates.length /
                              Math.max(
                                Math.ceil(
                                  (Date.now() - new Date(habit.createdAt).getTime()) /
                                    (1000 * 60 * 60 * 24),
                                ),
                                1,
                              )) *
                              100,
                          )}
                          %
                        </span>
                      </div>
                    </div>

                    <button
                      className={`complete-btn ${completed ? 'completed' : ''}`}
                      onClick={() => handleCompleteHabit(habit.id)}
                    >
                      {completed ? '✓ Concluído hoje' : '○ Completar hoje'}
                    </button>

                    <div className="habit-actions">
                      <button className="action-btn danger">
                        <FiTrash2 size={18} />
                      </button>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            )
          })
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        title={editingId ? 'Editar Hábito' : 'Novo Hábito'}
        onClose={() => {
          setIsModalOpen(false)
          setEditingId(null)
          setFormData({ name: '', category: 'saúde', color: '#6C63FF' })
        }}
        size="md"
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Nome do Hábito *"
            placeholder="Ex: Beber 2L de água"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <div className="input-group">
            <label className="input-label">Categoria</label>
            <select
              className="input"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Cor</label>
            <input
              type="color"
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="color-input"
            />
          </div>

          <div className="modal-actions">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              {editingId ? 'Atualizar' : 'Criar'} Hábito
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  )
}
