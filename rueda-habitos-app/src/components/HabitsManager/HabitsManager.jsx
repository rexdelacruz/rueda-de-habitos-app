import CategoryRow from '../CategoryRow/CategoryRow'
import AddHabitForm from '../AddHabitForm/AddHabitForm'
import { DOW } from '../../data/constants'
import styles from './HabitsManager.module.css'

function freqLabel(habit) {
  if (habit.freq === 'daily') return 'Diario'
  if (Array.isArray(habit.freq)) return habit.freq.map(i => DOW[i]).join(' · ')
  return ''
}

function HabitsManager({
  categories, habits,
  onAddCategory, onRenameCategory, onRecolorCategory, onDeleteCategory,
  onAddHabit, onDeleteHabit,
}) {
  function catById(id) {
    return categories.find(c => c.id === id)
  }

  return (
    <section>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Categorías</h3>
        {categories.map(cat => (
          <CategoryRow
            key={cat.id}
            category={cat}
            inUse={habits.some(h => h.categoryId === cat.id)}
            onRename={onRenameCategory}
            onRecolor={onRecolorCategory}
            onDelete={onDeleteCategory}
          />
        ))}
        <button className={styles.addCatBtn} onClick={onAddCategory}>+ Nueva categoría</button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Tus hábitos</h3>
        {habits.length === 0 && (
          <p className={styles.empty}>Aún no tienes hábitos. Agrega el primero abajo 👇</p>
        )}
        {habits.map(h => {
          const c = catById(h.categoryId)
          return (
            <div key={h.id} className={styles.habitCard}>
              <div className={styles.habitTop}>
                <div className={styles.habitTitle}>
                  <span className={styles.dot} style={{ background: c ? c.color : '#666' }} />
                  <span className={styles.habitName}>{h.name}</span>
                </div>
                <button className={styles.iconBtn} onClick={() => onDeleteHabit(h.id)} title="Eliminar hábito">
                  ✕
                </button>
              </div>
              <div className={styles.habitMeta}>
                <span className={styles.chip}>{c ? c.name : 'Sin categoría'}</span>
                {h.time && <span className={styles.chip}>{h.time}</span>}
                <span className={styles.chip}>{freqLabel(h)}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Agregar hábito</h3>
        <AddHabitForm categories={categories} onAdd={onAddHabit} />
      </div>
    </section>
  )
}

export default HabitsManager