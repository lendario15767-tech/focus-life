// Local Storage Service
const STORAGE_KEY = 'focus-life-data'

const defaultData = {
  tasks: [],
  habits: [],
  studies: [],
  finances: [],
  notes: [],
  user: {
    xp: 0,
    level: 1,
    achievements: [],
    streak: 0,
  },
  theme: 'light',
}

export const storageService = {
  // Get all data
  getData: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : defaultData
    } catch (error) {
      console.error('Error reading data:', error)
      return defaultData
    }
  },

  // Save all data
  saveData: (data) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Error saving data:', error)
    }
  },

  // Tasks
  getTasks: () => {
    const data = storageService.getData()
    return data.tasks
  },

  addTask: (task) => {
    const data = storageService.getData()
    const newTask = {
      id: Date.now(),
      createdAt: new Date(),
      completed: false,
      ...task,
    }
    data.tasks.push(newTask)
    storageService.saveData(data)
    return newTask
  },

  updateTask: (id, updates) => {
    const data = storageService.getData()
    const task = data.tasks.find(t => t.id === id)
    if (task) {
      Object.assign(task, updates)
      storageService.saveData(data)
    }
    return task
  },

  deleteTask: (id) => {
    const data = storageService.getData()
    data.tasks = data.tasks.filter(t => t.id !== id)
    storageService.saveData(data)
  },

  // Habits
  getHabits: () => {
    const data = storageService.getData()
    return data.habits
  },

  addHabit: (habit) => {
    const data = storageService.getData()
    const newHabit = {
      id: Date.now(),
      createdAt: new Date(),
      streak: 0,
      lastCompleted: null,
      completedDates: [],
      ...habit,
    }
    data.habits.push(newHabit)
    storageService.saveData(data)
    return newHabit
  },

  updateHabit: (id, updates) => {
    const data = storageService.getData()
    const habit = data.habits.find(h => h.id === id)
    if (habit) {
      Object.assign(habit, updates)
      storageService.saveData(data)
    }
    return habit
  },

  deleteHabit: (id) => {
    const data = storageService.getData()
    data.habits = data.habits.filter(h => h.id !== id)
    storageService.saveData(data)
  },

  // Financial Records
  getFinances: () => {
    const data = storageService.getData()
    return data.finances
  },

  addFinance: (finance) => {
    const data = storageService.getData()
    const newFinance = {
      id: Date.now(),
      createdAt: new Date(),
      ...finance,
    }
    data.finances.push(newFinance)
    storageService.saveData(data)
    return newFinance
  },

  updateFinance: (id, updates) => {
    const data = storageService.getData()
    const finance = data.finances.find(f => f.id === id)
    if (finance) {
      Object.assign(finance, updates)
      storageService.saveData(data)
    }
    return finance
  },

  deleteFinance: (id) => {
    const data = storageService.getData()
    data.finances = data.finances.filter(f => f.id !== id)
    storageService.saveData(data)
  },

  // Notes
  getNotes: () => {
    const data = storageService.getData()
    return data.notes
  },

  addNote: (note) => {
    const data = storageService.getData()
    const newNote = {
      id: Date.now(),
      createdAt: new Date(),
      updatedAt: new Date(),
      content: '',
      ...note,
    }
    data.notes.push(newNote)
    storageService.saveData(data)
    return newNote
  },

  updateNote: (id, updates) => {
    const data = storageService.getData()
    const note = data.notes.find(n => n.id === id)
    if (note) {
      Object.assign(note, { ...updates, updatedAt: new Date() })
      storageService.saveData(data)
    }
    return note
  },

  deleteNote: (id) => {
    const data = storageService.getData()
    data.notes = data.notes.filter(n => n.id !== id)
    storageService.saveData(data)
  },

  // User/Gamification
  getUser: () => {
    const data = storageService.getData()
    return data.user
  },

  updateUser: (updates) => {
    const data = storageService.getData()
    data.user = { ...data.user, ...updates }
    storageService.saveData(data)
    return data.user
  },

  addXP: (amount) => {
    const data = storageService.getData()
    data.user.xp += amount

    const xpPerLevel = 500
    const newLevel = Math.floor(data.user.xp / xpPerLevel) + 1

    if (newLevel > data.user.level) {
      data.user.level = newLevel
    }

    storageService.saveData(data)
    return data.user
  },

  // Theme
  getTheme: () => {
    const data = storageService.getData()
    return data.theme
  },

  setTheme: (theme) => {
    const data = storageService.getData()
    data.theme = theme
    storageService.saveData(data)
  },

  // Reset all data
  resetData: () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData))
  },
}
