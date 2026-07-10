import { computeStreak } from '../../utils/habitLogic'
import styles from './StreakList.module.css'

function StreakList({ habits, categories, logs }) {
  const rows = habits
    .map(h => ({ habit: h, streak: computeStreak(h, logs) }))
    .filter(r => r.streak > 0)
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 6)

  function catById(id) {
    return categories.find(c => c.id === id)
  }

  return (
    <div>
      <h2 className={styles.title}>Rachas activas</h2>
      {rows.length === 0 && (
        <div className={styles.empty}>Aún no hay rachas — completa un hábito hoy para empezar una 🔥</div>
      )}
      {rows.map(({ habit, streak }) => {
        const c = catById(habit.categoryId)
        return (
          <div key={habit.id} className={styles.row}>
            <span className={styles.dot} style={{ background: c ? c.color : '#666' }} />
            <span className={styles.name}>{habit.name}</span>
            <span className={`${styles.num} ${streak >= 3 ? styles.hot : ''}`}>
              {streak >= 3 ? '🔥' : ''} {streak}d
            </span>
          </div>
        )
      })}
    </div>
  )
}

export default StreakList