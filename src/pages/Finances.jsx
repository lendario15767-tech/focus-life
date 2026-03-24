import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiTrash2, FiDollarSign, FiTrendingUp, FiTrendingDown } from 'react-icons/fi'
import { Card, CardBody, Button, Input, Select, Modal } from '../components'
import { useFinances } from '../hooks'
import { toast } from 'react-toastify'
import './Finances.css'

const categories = [
  { value: 'salário', label: '💰 Salário' },
  { value: 'freelance', label: '💻 Freelance' },
  { value: 'investimento', label: '📈 Investimento' },
  { value: 'alimentação', label: '🍔 Alimentação' },
  { value: 'transporte', label: '🚗 Transporte' },
  { value: 'saúde', label: '🏥 Saúde' },
  { value: 'educação', label: '📚 Educação' },
  { value: 'entretenimento', label: '🎮 Entretenimento' },
  { value: 'outro', label: '📁 Outro' },
]

export default function Finances() {
  const { finances, addFinance, deleteFinance, getTotalBalance } = useFinances()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: 'outro',
    date: new Date().toISOString().split('T')[0],
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.description.trim() || !formData.amount) {
      toast.error('Preencha todos os campos')
      return
    }

    addFinance({
      ...formData,
      amount: parseFloat(formData.amount),
    })

    toast.success(
      `${formData.type === 'income' ? 'Receita' : 'Despesa'} registrada!`,
    )
    setFormData({
      description: '',
      amount: '',
      type: 'expense',
      category: 'outro',
      date: new Date().toISOString().split('T')[0],
    })
    setIsModalOpen(false)
  }

  const totalIncome = finances
    .filter(f => f.type === 'income')
    .reduce((sum, f) => sum + f.amount, 0)
  const totalExpense = finances
    .filter(f => f.type === 'expense')
    .reduce((sum, f) => sum + f.amount, 0)
  const balance = getTotalBalance()

  const monthlyExpenses = {}
  finances
    .filter(f => f.type === 'expense')
    .forEach(f => {
      const month = new Date(f.date).toLocaleDateString('pt-BR', {
        month: 'short',
        year: 'numeric',
      })
      monthlyExpenses[month] = (monthlyExpenses[month] || 0) + f.amount
    })

  return (
    <motion.div className="finances-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <div>
          <h1>💰 Finanças</h1>
          <p className="text-gray">Gerencie sua renda e despesas</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} variant="primary">
          <FiPlus /> Novo Registro
        </Button>
      </div>

      {/* Stats */}
      <div className="finance-stats">
        <motion.div whileHover={{ scale: 1.05 }}>
          <Card>
            <CardBody>
              <div className="stat-item">
                <div className="stat-header">
                  <FiTrendingUp size={24} color="#10B981" />
                  <span className="stat-label">Receitas</span>
                </div>
                <h3 className="stat-value success">R$ {totalIncome.toFixed(2)}</h3>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Card>
            <CardBody>
              <div className="stat-item">
                <div className="stat-header">
                  <FiTrendingDown size={24} color="#EF4444" />
                  <span className="stat-label">Despesas</span>
                </div>
                <h3 className="stat-value danger">-R$ {totalExpense.toFixed(2)}</h3>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }}>
          <Card>
            <CardBody>
              <div className="stat-item">
                <div className="stat-header">
                  <FiDollarSign size={24} color="#6C63FF" />
                  <span className="stat-label">Saldo</span>
                </div>
                <h3 className={`stat-value ${balance >= 0 ? 'success' : 'danger'}`}>
                  R$ {balance.toFixed(2)}
                </h3>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>

      {/* Transactions */}
      <Card>
        <CardBody>
          <h3 className="text-lg font-semibold mb-4">📊 Últimas Transações</h3>
          <div className="transactions-list">
            {finances.length === 0 ? (
              <p className="text-center text-gray">Nenhuma transação adicionada</p>
            ) : (
              finances
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map(finance => (
                  <motion.div
                    key={finance.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="transaction-item">
                      <div className="transaction-info">
                        <div className="transaction-header">
                          <h4 className="transaction-description">{finance.description}</h4>
                          <span className="transaction-date">
                            {new Date(finance.date).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <p className="transaction-category">
                          {categories.find(c => c.value === finance.category)?.label}
                        </p>
                      </div>
                      <div className="transaction-amount-container">
                        <span
                          className={`transaction-amount ${finance.type === 'income' ? 'income' : 'expense'}`}
                        >
                          {finance.type === 'income' ? '+' : '-'}R$ {finance.amount.toFixed(2)}
                        </span>
                        <button
                          className="delete-btn"
                          onClick={() => deleteFinance(finance.id)}
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
            )}
          </div>
        </CardBody>
      </Card>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        title="Novo Registro Financeiro"
        onClose={() => {
          setIsModalOpen(false)
          setFormData({
            description: '',
            amount: '',
            type: 'expense',
            category: 'outro',
            date: new Date().toISOString().split('T')[0],
          })
        }}
        size="md"
      >
        <form onSubmit={handleSubmit}>
          <Select
            label="Tipo *"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            options={[
              { value: 'income', label: '📥 Receita' },
              { value: 'expense', label: '📤 Despesa' },
            ]}
          />

          <Input
            label="Descrição *"
            placeholder="Ex: Novo notebook"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />

          <Input
            label="Valor *"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          />

          <Select
            label="Categoria *"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            options={categories}
          />

          <Input
            label="Data *"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />

          <div className="modal-actions">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              Registrar
            </Button>
          </div>
        </form>
      </Modal>
    </motion.div>
  )
}
