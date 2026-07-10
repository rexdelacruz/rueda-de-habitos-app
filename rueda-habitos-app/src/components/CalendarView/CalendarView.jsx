import { dateKey, mondayIndex, sameDay } from '../../utils/dates'
import { isScheduled } from '../../utils/habitLogic'
import { DOW, MONTHS } from '../../data/constants'
import styles from './CalendarView.module.css'

function CalendarView({ cursor, onCursorChange, habits, categories, logs, onDayClick }) {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
  const startPad = mondayIndex(first)
  const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()
  const today = new Date()

  function catById(id) {
    return categories.find(c => c.id === id)
  }
  function prevMonth() {
    onCursorChange(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))
  }
  function nextMonth() {
    onCursorChange(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))
  }

  const cells = []
  for (let i = 0; i < startPad; i++) {
    cells.push(<div key={`pad-${i}`} className={`${styles.cell} ${styles.pad}`} />)
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(cursor.getFullYear(), cursor.getMonth(), day)
    const key = dateKey(date)
    const dayData = logs[key] || { entries: {} }
    const scheduled = habits.filter(h => isScheduled(h, date))
    const doneHabits = scheduled.filter(h => dayData.entries[h.id]?.done)
    const pct = scheduled.length > 0 ? Math.round((doneHabits.length / scheduled.length) * 100) : null
    const dotCats = [...new Set(doneHabits.map(h => h.categoryId))]
    const isToday = sameDay(date, today)

    cells.push(
      <div
        key={key}
        className={`${styles.cell} ${isToday ? styles.today : ''}`}
        onClick={() => onDayClick(date)}
      >
        <span className={styles.daynum}>{day}</span>
        {pct !== null && <span className={styles.pct}>{pct}%</span>}
        <div className={styles.dots}>
          {dotCats.slice(0, 6).map(cid => {
            const c = catById(cid)
            return <span key={cid} className={styles.dotItem} style={{ background: c ? c.color : '#666' }} />
          })}
        </div>
      </div>
    )
  }

  return (
    <section>
      <div className={styles.head}>
        <div className={styles.navLeft}>
          <button className={styles.arrow} onClick={prevMonth}>‹</button>
          <div className={styles.title}>{MONTHS[cursor.getMonth()]} {cursor.getFullYear()}</div>
          <button className={styles.arrow} onClick={nextMonth}>›</button>
        </div>
        <button className={styles.todayBtn} onClick={() => onCursorChange(new Date())}>Hoy</button>
      </div>

      <div className={styles.grid}>
        {DOW.map(d => <div key={d} className={styles.dow}>{d}</div>)}
        {cells}
      </div>
    </section>
  )
}

export default CalendarView