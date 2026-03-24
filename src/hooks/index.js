import { useState, useEffect } from 'react'
import { storageService } from '../services/storageService'

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.error(error)
    }
  }

  return [storedValue, setValue]
}

export const useTheme = () => {
  const [theme, setTheme] = useLocalStorage('theme', 'light')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return { theme, setTheme, toggleTheme }
}

export const useTasks = () => {
  const [tasks, setTasks] = useState(() => storageService.getTasks())

  const addTask = (task) => {
    const newTask = storageService.addTask(task)
    setTasks(storageService.getTasks())
    return newTask
  }

  const updateTask = (id, updates) => {
    storageService.updateTask(id, updates)
    setTasks(storageService.getTasks())
  }

  const deleteTask = (id) => {
    storageService.deleteTask(id)
    setTasks(storageService.getTasks())
  }

  const toggleTaskComplete = (id) => {
    const task = tasks.find(t => t.id === id)
    updateTask(id, { completed: !task.completed })
  }

  return { tasks, addTask, updateTask, deleteTask, toggleTaskComplete }
}

export const useHabits = () => {
  const [habits, setHabits] = useState(() => storageService.getHabits())

  const addHabit = (habit) => {
    const newHabit = storageService.addHabit(habit)
    setHabits(storageService.getHabits())
    return newHabit
  }

  const updateHabit = (id, updates) => {
    storageService.updateHabit(id, updates)
    setHabits(storageService.getHabits())
  }

  const deleteHabit = (id) => {
    storageService.deleteHabit(id)
    setHabits(storageService.getHabits())
  }

  const completeHabit = (id) => {
    const habit = habits.find(h => h.id === id)
    if (habit) {
      const today = new Date().toDateString()
      const alreadyCompletedToday = habit.completedDates.includes(today)

      if (!alreadyCompletedToday) {
        const newCompletedDates = [...habit.completedDates, today]
        const streak = calculateStreak(newCompletedDates)

        updateHabit(id, {
          completedDates: newCompletedDates,
          streak,
          lastCompleted: today,
        })
      }
    }
  }

  return { habits, addHabit, updateHabit, deleteHabit, completeHabit }
}

export const useFinances = () => {
  const [finances, setFinances] = useState(() => storageService.getFinances())

  const addFinance = (finance) => {
    const newFinance = storageService.addFinance(finance)
    setFinances(storageService.getFinances())
    return newFinance
  }

  const updateFinance = (id, updates) => {
    storageService.updateFinance(id, updates)
    setFinances(storageService.getFinances())
  }

  const deleteFinance = (id) => {
    storageService.deleteFinance(id)
    setFinances(storageService.getFinances())
  }

  const getTotalBalance = () => {
    return finances.reduce((sum, f) => {
      return f.type === 'income' ? sum + f.amount : sum - f.amount
    }, 0)
  }

  return { finances, addFinance, updateFinance, deleteFinance, getTotalBalance }
}

export const useNotes = () => {
  const [notes, setNotes] = useState(() => storageService.getNotes())

  const addNote = (note) => {
    const newNote = storageService.addNote(note)
    setNotes(storageService.getNotes())
    return newNote
  }

  const updateNote = (id, updates) => {
    storageService.updateNote(id, updates)
    setNotes(storageService.getNotes())
  }

  const deleteNote = (id) => {
    storageService.deleteNote(id)
    setNotes(storageService.getNotes())
  }

  return { notes, addNote, updateNote, deleteNote }
}

export const useUser = () => {
  const [user, setUser] = useState(() => storageService.getUser())

  const updateUser = (updates) => {
    const updatedUser = storageService.updateUser(updates)
    setUser(updatedUser)
  }

  const addXP = (amount) => {
    const updatedUser = storageService.addXP(amount)
    setUser(updatedUser)
  }

  return { user, updateUser, addXP }
}

// Helper function to calculate streak
const calculateStreak = (completedDates) => {
  if (completedDates.length === 0) return 0

  const sortedDates = completedDates
    .map(d => new Date(d))
    .sort((a, b) => b - a)

  let streak = 1
  for (let i = 0; i < sortedDates.length - 1; i++) {
    const current = new Date(sortedDates[i])
    const next = new Date(sortedDates[i + 1])
    const diffTime = Math.abs(current - next)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) {
      streak++
    } else {
      break
    }
  }

  return streak
}
