import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiTrash2, FiEdit2, FiSave, FiX } from 'react-icons/fi'
import { Card, CardBody, Button, Input, Modal, TextArea } from '../components'
import { useNotes } from '../hooks'
import { toast } from 'react-toastify'
import './Notes.css'

export default function Notes() {
  const { notes, addNote, deleteNote, updateNote } = useNotes()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [selectedNote, setSelectedNote] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.title.trim()) {
      toast.error('Título é obrigatório')
      return
    }

    if (editingId) {
      updateNote(editingId, formData)
      toast.success('Nota atualizada!')
      setEditingId(null)
    } else {
      addNote(formData)
      toast.success('Nota criada!')
    }

    setFormData({ title: '', content: '' })
    setIsModalOpen(false)
    setSelectedNote(null)
  }

  const handleEdit = (note) => {
    setFormData({ title: note.title, content: note.content })
    setEditingId(note.id)
    setIsModalOpen(true)
  }

  const handleViewNote = (note) => {
    setSelectedNote(note)
  }

  const handleDeleteNote = (id) => {
    deleteNote(id)
    toast.success('Nota removida')
    setSelectedNote(null)
  }

  return (
    <motion.div className="notes-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <div>
          <h1>📝 Notas</h1>
          <p className="text-gray">Crie e organize suas notas pessoais</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} variant="primary">
          <FiPlus /> Nova Nota
        </Button>
      </div>

      {/* Notes Grid */}
      <div className="notes-grid">
        {notes.length === 0 ? (
          <Card>
            <CardBody className="text-center py-8">
              <p className="text-gray">Nenhuma nota criada ainda</p>
              <Button
                onClick={() => setIsModalOpen(true)}
                variant="primary"
                className="mt-4"
              >
                Criar primeira nota
              </Button>
            </CardBody>
          </Card>
        ) : (
          notes.map(note => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="note-card-wrapper"
            >
              <Card
                className="note-card"
                onClick={() => handleViewNote(note)}
              >
                <CardBody>
                  <div className="note-header">
                    <h3 className="note-title">{note.title}</h3>
                    <div className="note-card-actions">
                      <button
                        className="action-btn"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleEdit(note)
                        }}
                      >
                        <FiEdit2 size={16} />
                      </button>
                      <button
                        className="action-btn danger"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeleteNote(note.id)
                        }}
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="note-preview">{note.content.substring(0, 100)}</p>
                  <p className="note-date">
                    {new Date(note.updatedAt).toLocaleDateString('pt-BR')}
                  </p>
                </CardBody>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      {/* Modal - Create/Edit */}
      <Modal
        isOpen={isModalOpen && !selectedNote}
        title={editingId ? 'Editar Nota' : 'Nova Nota'}
        onClose={() => {
          setIsModalOpen(false)
          setEditingId(null)
          setFormData({ title: '', content: '' })
        }}
        size="lg"
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Título *"
            placeholder="Digite o título"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />

          <TextArea
            label="Conteúdo"
            placeholder="Digite sua nota aqui..."
            rows={8}
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          />

          <div className="modal-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsModalOpen(false)
                setEditingId(null)
                setFormData({ title: '', content: '' })
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              {editingId ? 'Atualizar' : 'Criar'} Nota
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal - View */}
      <Modal
        isOpen={!!selectedNote}
        title={selectedNote?.title || 'Nota'}
        onClose={() => setSelectedNote(null)}
        size="lg"
      >
        <div className="note-view">
          <div className="view-content">
            <p>{selectedNote?.content}</p>
          </div>
          <div className="view-actions">
            <Button variant="secondary" onClick={() => setSelectedNote(null)}>
              Fechar
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                handleEdit(selectedNote)
                setSelectedNote(null)
              }}
            >
              <FiEdit2 /> Editar
            </Button>
          </div>
        </div>
      </Modal>
    </motion.div>
  )
}
