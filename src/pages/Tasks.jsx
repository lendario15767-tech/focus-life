import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiTrash2, FiEdit2, FiCheckCircle, FiCircle } from 'react-icons/fi'
import { Card, CardBody, Button, Input, Select, Modal } from '../components'
import { useTasks, useUser } from '../hooks'
import { toast } from 'react-toastify'
import './Tasks.css'

export default function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskComplete } = useTasks()
  const { addXP } = useUser()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.title.trim()) {
      toast.error('Título da tarefa é obrigatório')
      return
    }

    if (editingId) {
      updateTask(editingId, formData)
      toast.success('Tarefa atualizada!')
      setEditingId(null)
    } else {
      addTask(formData)
      toast.success('Tarefa criada! +20 XP')
      addXP(20)
    }

    setFormData({ title: '', description: '', priority: 'medium', dueDate: '' })
    setIsModalOpen(false)
  }

  const handleEdit = (task) => {
    setFormData({
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'medium',
      dueDate: task.dueDate || '',
    })
    setEditingId(task.id)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    deleteTask(id)
    toast.success('Tarefa removida')
  }

  const handleToggleComplete = (id) => {
    const task = tasks.find(t => t.id === id)
    toggleTaskComplete(id)
    if (!task.completed) {
      toast.success('Tarefa concluída! +50 XP')
      addXP(50)
    }
  }

  return (
    <motion.div className="tasks-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <div>
          <h1>📋 Tarefas</h1>
          <p className="text-gray">Gerencie suas tarefas diárias</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} variant="primary">
          <FiPlus /> Nova Tarefa
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button className="tab active">Todas</button>
        <button className="tab">Pendentes</button>
        <button className="tab">Concluídas</button>
        <button className="tab">Alta Prioridade</button>
      </div>

      {/* Tasks List */}
      <div className="tasks-list">
        {tasks.length === 0 ? (
          <Card>
            <CardBody className="text-center py-8">
              <p className="text-gray">Nenhuma tarefa criada ainda</p>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="primary"
                className="mt-4"
              >
                Criar primeira tarefa
              </Button>
            </CardBody>
          </Card>
        ) : (
          tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Card className={`task-card ${task.completed ? 'completed' : ''}`}>
                <CardBody>
                  <div className="task-content">
                    <button
                      className="checkbox-btn"
                      onClick={() => handleToggleComplete(task.id)}
                    >
                      {task.completed ? (
                        <FiCheckCircle size={24} color="var(--color-success)" />
                      ) : (
                        <FiCircle size={24} />
                      )}
                    </button>

                    <div className="task-info">
                      <h3
                        className={`task-title ${task.completed ? 'line-through' : ''}`}
                      >
                        {task.title}
                      </h3>
                      {task.description && (
                        <p className="task-description">{task.description}</p>
                      )}
                      <div className="task-meta">
                        <span className={`priority priority-${task.priority}`}>
                          {task.priority === 'high' && '🔴'}
                          {task.priority === 'medium' && '🟡'}
                          {task.priority === 'low' && '🟢'}
                          {task.priority || 'Normal'}
                        </span>
                        {task.dueDate && (
                          <span className="due-date">
                            📅 {new Date(task.dueDate).toLocaleDateString('pt-BR')}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="task-actions">
                      <button
                        className="action-btn"
                        onClick={() => handleEdit(task)}
                        title="Editar"
                      >
                        <FiEdit2 />
                      </button>
                      <button
                        className="action-btn danger"
                        onClick={() => handleDelete(task.id)}
                        title="Deletar"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        title={editingId ? 'Editar Tarefa' : 'Nova Tarefa'}
        onClose={() => {
          setIsModalOpen(false)
          setEditingId(null)
          setFormData({ title: '', description: '', priority: 'medium', dueDate: '' })
        }}
        size="md"
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Título *"
            placeholder="Ex: Estudar React"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />

          <Input
            label="Descrição"
            placeholder="Adicione mais detalhes..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <Select
            label="Prioridade"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            options={[
              { value: 'low', label: '🟢 Baixa' },
              { value: 'medium', label: '🟡 Média' },
              { value: 'high', label: '🔴 Alta' },
            ]}
          />

          <Input
            label="Data de Vencimento"
            type="date"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
          />

          <div className="modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsModalOpen(false)
                setEditingId(null)
                setFormData({ title: '', description: '', priority: 'medium', dueDate: '' })
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              {editingId ? 'Atualizar' : 'Criar'} Tarefa
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  )
}
