import { motion } from 'framer-motion'
import { FiAward, FiStar, FiTrendingUp, FiTarget } from 'react-icons/fi'
import { Card, CardBody } from '../components'
import { useUser, useTasks, useHabits } from '../hooks'
import './Gamification.css'

const achievements = [
  {
    id: 1,
    name: 'Primeiro Passo',
    description: 'Complete sua primeira tarefa',
    icon: '🎯',
    unlocked: true,
  },
  {
    id: 2,
    name: 'Semana de Ouro',
    description: 'Mantenha 7 dias de streak em um hábito',
    icon: '⭐',
    unlocked: false,
  },
  {
    id: 3,
    name: 'Mês Perfeito',
    description: 'Complete 30 tarefas em um mês',
    icon: '🏆',
    unlocked: false,
  },
  {
    id: 4,
    name: 'Milha Extra',
    description: 'Estude 100 horas',
    icon: '📚',
    unlocked: false,
  },
  {
    id: 5,
    name: 'Gerenciador Financeiro',
    description: 'Registre 50 transações financeiras',
    icon: '💰',
    unlocked: false,
  },
  {
    id: 6,
    name: 'Escritor',
    description: 'Crie 10 notas',
    icon: '✍️',
    unlocked: false,
  },
]

export default function Gamification() {
  const { user } = useUser()
  const { tasks } = useTasks()
  const { habits } = useHabits()

  const xpPerLevel = 500
  const currentLevelXP = user.xp % xpPerLevel
  const progressPercentage = (currentLevelXP / xpPerLevel) * 100

  const completedTasks = tasks.filter(t => t.completed).length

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
      className="gamification-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="page-header" variants={itemVariants}>
        <div>
          <h1>🏆 Gamificação</h1>
          <p className="text-gray">Acompanhe seu progresso e desbloqueie achievements</p>
        </div>
      </motion.div>

      {/* User Profile */}
      <motion.div variants={itemVariants}>
        <Card className="profile-card">
          <CardBody>
            <div className="profile-content">
              <div className="profile-avatar">
                <span className="avatar-text">{user.level}</span>
              </div>
              <div className="profile-info">
                <h2 className="profile-name">Nível {user.level}</h2>
                <p className="profile-xp">Total de XP: {user.xp}</p>
              </div>
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-label">Tarefas</span>
                  <span className="stat-value">{completedTasks}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Hábitos</span>
                  <span className="stat-value">{habits.length}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Achievements</span>
                  <span className="stat-value">{achievements.filter(a => a.unlocked).length}</span>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Level Progress */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardBody>
            <h3 className="text-lg font-semibold mb-4">⚡ Progresso para o Próximo Nível</h3>
            <div className="level-progress">
              <div className="progress-bar-large">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
              <p className="progress-text">
                {currentLevelXP} / {xpPerLevel} XP
              </p>
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div className="stats-grid" variants={itemVariants}>
        <Card>
          <CardBody>
            <div className="stat-item">
              <FiTarget size={24} color="#6C63FF" />
              <div>
                <p className="text-gray">Total de Tarefas</p>
                <h3 className="text-xl font-bold">{tasks.length}</h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="stat-item">
              <FiTrendingUp size={24} color="#10B981" />
              <div>
                <p className="text-gray">Taxa de Conclusão</p>
                <h3 className="text-xl font-bold">
                  {tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0}%
                </h3>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="stat-item">
              <FiStar size={24} color="#F59E0B" />
              <div>
                <p className="text-gray">Maior Streak</p>
                <h3 className="text-xl font-bold">
                  {Math.max(...habits.map(h => h.streak), 0)}
                </h3>
              </div>
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardBody>
            <h3 className="text-lg font-semibold mb-4">
              <FiAward className="inline mr-2" />
              Achievements
            </h3>
            <div className="achievements-grid">
              {achievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  className={`achievement ${achievement.unlocked ? 'unlocked' : 'locked'}`}
                  whileHover={achievement.unlocked ? { scale: 1.05 } : {}}
                >
                  <div className="achievement-icon">{achievement.icon}</div>
                  <h4 className="achievement-name">{achievement.name}</h4>
                  <p className="achievement-description">{achievement.description}</p>
                  {!achievement.unlocked && (
                    <span className="locked-badge">Bloqueado</span>
                  )}
                </motion.div>
              ))}
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Leaderboard Info */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardBody>
            <h3 className="text-lg font-semibold mb-4">📊 Estatísticas Gerais</h3>
            <div className="stats-list">
              <div className="stat-row">
                <span>Total de XP Ganho</span>
                <span className="stat-value">{user.xp} XP</span>
              </div>
              <div className="stat-row">
                <span>Nível Atual</span>
                <span className="stat-value">{user.level}</span>
              </div>
              <div className="stat-row">
                <span>Tarefas Concluídas</span>
                <span className="stat-value">{completedTasks}</span>
              </div>
              <div className="stat-row">
                <span>Hábitos Criados</span>
                <span className="stat-value">{habits.length}</span>
              </div>
              <div className="stat-row">
                <span>Achievements Desbloqueados</span>
                <span className="stat-value">
                  {achievements.filter(a => a.unlocked).length}/{achievements.length}
                </span>
              </div>
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Tips */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardBody>
            <h3 className="text-lg font-semibold mb-4">💡 Dicas para Ganhar XP</h3>
            <ul className="tips-list">
              <li>✓ Complete uma tarefa: +50 XP</li>
              <li>✓ Crie uma tarefa: +20 XP</li>
              <li>✓ Complete um hábito diário: +75 XP</li>
              <li>✓ Mantenha uma sequência de 7 dias: +200 XP</li>
              <li>✓ Estude 1 hora: +100 XP</li>
            </ul>
          </CardBody>
        </Card>
      </motion.div>
    </motion.div>
  )
}
