import HabitRow from '../HabitRow/HabitRow'
import { dateKey, mondayIndex, addDays, sameDay } from '../../utils/dates'
import { isScheduled, getDayData, computeStreak } from '../../utils/habitLogic'
import { DOW_FULL, MONTHS } from '../../data/constants'
import styles from './TodayView.module.css'

function TodayView({
  selectedDate, onDateChange,
  habits, categories, logs,
  onToggle, onNoteChange, onDayNoteChange,
}) {
  const dayData = getDayData(logs, selectedDate)
  const key = dateKey(selectedDate)

  const scheduled = habits
    .filter(h => isScheduled(h, selectedDate))
    .slice()
    .sort((a, b) => {
      if (a.time && b.time) return a.time.localeCompare(b.time)
      if (a.time) return -1
      if (b.time) return 1
      return a.name.localeCompare(b.name)
    })

  const doneCount = scheduled.filter(h => dayData.entries[h.id]?.done).length
  const pct = scheduled.length > 0 ? Math.round((doneCount / scheduled.length) * 100) : 0

  function catById(id) {
    return categories.find(c => c.id === id)
  }

  return (
    <section>
      <div className={styles.nav}>
        <div className={styles.navLeft}>
          <button className={styles.arrow} onClick={() => onDateChange(addDays(selectedDate, -1))}>‹</button>
          <div>
            <div className={styles.title}>
              {DOW_FULL[mondayIndex(selectedDate)]} {selectedDate.getDate()} de {MONTHS[selectedDate.getMonth()]}
            </div>
            <div className={styles.sub}>
              {sameDay(selectedDate, new Date())
                ? 'Hoy'
                : `${selectedDate.getFullYear()} · ${MONTHS[selectedDate.getMonth()]}`}
            </div>
          </div>
          <button className={styles.arrow} onClick={() => onDateChange(addDays(selectedDate, 1))}>›</button>
        </div>
        <button className={styles.todayBtn} onClick={() => onDateChange(new Date())}>Hoy</button>
      </div>

      <div className={styles.progressWrap}>
        <div className={styles.progressLabel}>
          <span>{doneCount} / {scheduled.length} hábitos</span>
          <span>{pct}%</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div>
        {scheduled.length === 0 && (
          <div className={styles.empty}>
            No tienes hábitos programados este día.<br />
            Agrega uno en la pestaña <strong>Hábitos</strong>.
          </div>
        )}
        {scheduled.map(habit => (
          <HabitRow
            key={habit.id}
            habit={habit}
            category={catById(habit.categoryId)}
            entry={dayData.entries[habit.id]}
            streak={computeStreak(habit, logs)}
            onToggle={(habitId) => onToggle(key, habitId)}
            onNoteChange={(habitId, note) => onNoteChange(key, habitId, note)}
          />
        ))}
      </div>

      <div className={styles.dayNote}>
        <label htmlFor="dayNote">Notas del día</label>
        <textarea
          id="dayNote"
          value={dayData.note}
          onChange={e => onDayNoteChange(key, e.target.value)}
          placeholder="¿Cómo te sentiste hoy? Algo que quieras recordar…"
        />
      </div>
    </section>
  )
}

export default TodayView