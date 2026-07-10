import { useState } from 'react'
import { useLocalStorageState } from './hooks/useLocalStorageState'
import Sidebar from './components/Sidebar/Sidebar'
import Tabs from './components/Tabs/Tabs'
import TodayView from './components/TodayView/TodayView'
import CalendarView from './components/CalendarView/CalendarView'
import HabitsManager from './components/HabitsManager/HabitsManager'
import { DEFAULT_CATEGORIES, DEFAULT_HABITS, PALETTE } from './data/constants'
import styles from './App.module.css'

function App() {
  // --- Estado persistido en localStorage ---
  const [categories, setCategories] = useLocalStorageState('categories', DEFAULT_CATEGORIES)
  const [habits, setHabits] = useLocalStorageState('habits', DEFAULT_HABITS)
  const [logs, setLogs] = useLocalStorageState('logs', {})

  // --- Estado de navegación (no se guarda, se resetea al recargar) ---
  const [activeTab, setActiveTab] = useState('hoy')
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [calendarCursor, setCalendarCursor] = useState(new Date())
  const [wheelPeriod, setWheelPeriod] = useState('day')

  // --- Acciones sobre logs (marcar hábito, notas) ---
  function toggleHabit(dayKey, habitId) {
    setLogs(prev => {
      const day = prev[dayKey] || { note: '', entries: {} }
      const entry = day.entries[habitId] || { done: false, note: '' }
      return {
        ...prev,
        [dayKey]: {
          ...day,
          entries: { ...day.entries, [habitId]: { ...entry, done: !entry.done } },
        },
      }
    })
  }

  function setHabitNote(dayKey, habitId, note) {
    setLogs(prev => {
      const day = prev[dayKey] || { note: '', entries: {} }
      const entry = day.entries[habitId] || { done: false, note: '' }
      return {
        ...prev,
        [dayKey]: {
          ...day,
          entries: { ...day.entries, [habitId]: { ...entry, note } },
        },
      }
    })
  }

  function setDayNote(dayKey, note) {
    setLogs(prev => {
      const day = prev[dayKey] || { note: '', entries: {} }
      return { ...prev, [dayKey]: { ...day, note } }
    })
  }

  // --- Acciones sobre categorías ---
  function addCategory() {
    const id = 'cat_' + Date.now()
    const color = PALETTE[categories.length % PALETTE.length]
    setCategories([...categories, { id, name: 'Nueva categoría', color }])
  }

  function renameCategory(id, name) {
    setCategories(categories.map(c => (c.id === id ? { ...c, name } : c)))
  }

  function recolorCategory(id, color) {
    setCategories(categories.map(c => (c.id === id ? { ...c, color } : c)))
  }

  function deleteCategory(id) {
    setCategories(categories.filter(c => c.id !== id))
  }

  // --- Acciones sobre hábitos ---
  function addHabit(habitData) {
    setHabits([...habits, { id: 'h_' + Date.now(), ...habitData }])
  }

  function deleteHabit(id) {
    if (!confirm('¿Eliminar este hábito? Se perderá su historial visible.')) return
    setHabits(habits.filter(h => h.id !== id))
  }

  // --- Respaldo ---
  function handleImport(data) {
    if (Array.isArray(data.categories)) setCategories(data.categories)
    if (Array.isArray(data.habits)) setHabits(data.habits)
    if (data.logs && typeof data.logs === 'object') setLogs(data.logs)
  }

  return (
    <div className={styles.shell}>
      <Sidebar
        categories={categories}
        habits={habits}
        logs={logs}
        period={wheelPeriod}
        onPeriodChange={setWheelPeriod}
        onImport={handleImport}
      />

      <main className={styles.main}>
        <Tabs active={activeTab} onChange={setActiveTab} />

        {activeTab === 'hoy' && (
          <TodayView
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            habits={habits}
            categories={categories}
            logs={logs}
            onToggle={toggleHabit}
            onNoteChange={setHabitNote}
            onDayNoteChange={setDayNote}
          />
        )}

        {activeTab === 'calendario' && (
          <CalendarView
            cursor={calendarCursor}
            onCursorChange={setCalendarCursor}
            habits={habits}
            categories={categories}
            logs={logs}
            onDayClick={(date) => { setSelectedDate(date); setActiveTab('hoy') }}
          />
        )}

        {activeTab === 'habitos' && (
          <HabitsManager
            categories={categories}
            habits={habits}
            onAddCategory={addCategory}
            onRenameCategory={renameCategory}
            onRecolorCategory={recolorCategory}
            onDeleteCategory={deleteCategory}
            onAddHabit={addHabit}
            onDeleteHabit={deleteHabit}
          />
        )}
      </main>
    </div>
  )
}

export default App