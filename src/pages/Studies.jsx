import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiTrash2, FiClock, FiBookOpen } from 'react-icons/fi'
import { Card, CardBody, Button, Input, Select, Modal } from '../components'
import { toast } from 'react-toastify'
import './Studies.css'

const initialSubjects = [
  { id: 1, name: 'React', totalHours: 12.5, sessions: 25 },
  { id: 2, name: 'JavaScript', totalHours: 20, sessions: 40 },
]

export default function Studies() {
  const [subjects, setSubjects] = useState(initialSubjects)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [pomodoroActive, setPomodoroActive] = useState(false)
  const [pomodoroSeconds, setPomodoroSeconds] = useState(1500) // 25 minutes
  const [pomodoroRunning, setPomodoroRunning] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    hoursStudied: '',
  })

  const handleAddSubject = (e) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.hoursStudied) {
      toast.error('Preencha todos os campos')
      return
    }

    if (isNaN(parseFloat(formData.hoursStudied)) || parseFloat(formData.hoursStudied) <= 0) {
      toast.error('Digite um valor válido para horas')
      return
    }

    const newSubject = {
      id: Date.now(),
      name: formData.name,
      totalHours: parseFloat(formData.hoursStudied),
      sessions: 1,
      createdAt: new Date(),
    }

    setSubjects([...subjects, newSubject])
    setFormData({ name: '', hoursStudied: '' })
    setIsModalOpen(false)
    toast.success('Matéria adicionada! +100 XP')
  }

  const deleteSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id))
    toast.success('Matéria removida')
  }

  // Pomodoro Timer
  useEffect(() => {
    let interval
    if (pomodoroRunning && pomodoroSeconds > 0) {
      interval = setInterval(() => {
        setPomodoroSeconds(prev => prev - 1)
      }, 1000)
    } else if (pomodoroSeconds === 0 && pomodoroRunning) {
      toast.success('Sessão Pomodoro concluída! 🎉')
      setPomodoroRunning(false)
      setPomodoroSeconds(1500)
    }
    return () => clearInterval(interval)
  }, [pomodoroRunning, pomodoroSeconds])

  const togglePomodoro = () => {
    setPomodoroRunning(!pomodoroRunning)
  }

  const resetPomodoro = () => {
    setPomodoroRunning(false)
    setPomodoroSeconds(1500)
  }

  return (
    <motion.div className="studies-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <div>
          <h1>📚 Estudos</h1>
          <p className="text-gray">Rastreie seu progresso de aprendizado</p>
        </div>
        <div className="header-actions">
          <Button onClick={() => setPomodoroActive(true)} variant="primary">
            <FiClock /> Timer Pomodoro
          </Button>
          <Button onClick={() => setIsModalOpen(true)} variant="primary">
            <FiPlus /> Nova Matéria
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="studies-stats">
        <Card>
          <CardBody>
            <div className="stat-content">
              <div className="stat-icon">
                <FiBookOpen size={24} />
              </div>
              <div className="stat-text">
                <p className="text-gray">Total de Matérias</p>
                <h3 className="text-xl font-bold">{subjects.length}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="stat-content">
              <div className="stat-icon">
                <FiClock size={24} />
              </div>
              <div className="stat-text">
                <p className="text-gray">Horas Estudadas</p>
                <h3 className="text-xl font-bold">
                  {subjects.reduce((sum, s) => sum + s.totalHours, 0).toFixed(1)}h
                </h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="stat-content">
              <div className="stat-icon">
                <FiBookOpen size={24} />
              </div>
              <div className="stat-text">
                <p className="text-gray">Sessões</p>
                <h3 className="text-xl font-bold">
                  {subjects.reduce((sum, s) => sum + s.sessions, 0)}
                </h3>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Subjects */}
      <div className="subjects-list">
        {subjects.length === 0 ? (
          <Card>
            <CardBody className="text-center py-8">
              <p className="text-gray">Nenhuma matéria adicionada</p>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="primary"
                className="mt-4"
              >
                Adicionar matéria
              </Button>
            </CardBody>
          </Card>
        ) : (
          subjects.map((subject) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card>
                <CardBody>
                  <div className="subject-content">
                    <div className="subject-info">
                      <h3 className="subject-name">{subject.name}</h3>
                      <div className="subject-stats">
                        <span>⏱️ {subject.totalHours}h estudadas</span>
                        <span>📊 {subject.sessions} sessões</span>
                      </div>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${Math.min(subject.totalHours * 5, 100)}%` }}
                        />
                      </div>
                    </div>
                    <button
                      className="action-btn danger"
                      onClick={() => deleteSubject(subject.id)}
                    >
                      <FiTrash2 />
                    </button>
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
        title="Nova Matéria"
        onClose={() => {
          setIsModalOpen(false)
          setFormData({ name: '', hoursStudied: '' })
        }}
        size="md"
      >
        <form onSubmit={handleAddSubject}>
          <Input
            label="Nome da Matéria *"
            placeholder="Ex: React"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <Input
            label="Horas Estudadas *"
            type="number"
            min="0"
            step="0.5"
            placeholder="Ex: 5"
            value={formData.hoursStudied}
            onChange={(e) => setFormData({ ...formData, hoursStudied: e.target.value })}
          />

          <div className="modal-actions">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              Adicionar Matéria
            </Button>
          </div>
        </form>
      </Modal>

      {/* Pomodoro Modal */}
      <Modal
        isOpen={pomodoroActive}
        title="🍅 Pomodoro Timer"
        onClose={() => {
          setPomodoroActive(false)
          setPomodoroRunning(false)
        }}
        size="sm"
      >
        <div className="pomodoro-content">
          <div className="pomodoro-timer">
            {String(Math.floor(pomodoroSeconds / 60)).padStart(2, '0')}:{String(pomodoroSeconds % 60).padStart(2, '0')}
          </div>
          <p className="text-gray text-center">Sessão de foco de 25 minutos</p>
          
          <div className="pomodoro-controls">
            <Button 
              variant={pomodoroRunning ? 'danger' : 'success'}
              onClick={togglePomodoro}
              fullWidth
            >
              {pomodoroRunning ? '⏸ Pausar' : '▶ Iniciar'}
            </Button>
            <Button 
              variant="secondary"
              onClick={resetPomodoro}
              fullWidth
            >
              🔄 Resetar
            </Button>
          </div>
          
          <Button 
            fullWidth 
            variant="secondary" 
            onClick={() => {
              setPomodoroActive(false)
              setPomodoroRunning(false)
            }}
            className="mt-2"
          >
            Fechar
          </Button>
        </div>
      </Modal>
    </motion.div>
  )
}
