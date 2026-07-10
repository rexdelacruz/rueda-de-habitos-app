import { useState } from 'react'
import { DOW } from '../../data/constants'
import styles from './AddHabitForm.module.css'

function AddHabitForm({ categories, onAdd }) {
  const [name, setName] = useState('')
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '')
  const [time, setTime] = useState('')
  const [freqMode, setFreqMode] = useState('daily')
  const [customDays, setCustomDays] = useState([])

  function toggleDay(idx) {
    setCustomDays(prev =>
      prev.includes(idx) ? prev.filter(d => d !== idx) : [...prev, idx]
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !categoryId) return
    const freq = freqMode === 'daily' ? 'daily' : (customDays.length ? [...customDays].sort() : 'daily')
    onAdd({ name: name.trim(), categoryId, time, freq })
    setName('')
    setTime('')
    setFreqMode('daily')
    setCustomDays([])
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <label>Nombre</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Ej. Meditar 10 min" />
      </div>

      <div className={styles.row}>
        <label>Categoría</label>
        <div className={styles.catSelect}>
          {categories.map(c => (
            <button
              type="button"
              key={c.id}
              className={`${styles.catPick} ${categoryId === c.id ? styles.selected : ''}`}
              onClick={() => setCategoryId(c.id)}
            >
              <span className={styles.catDot} style={{ background: c.color }} />
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.row}>
          <label>Horario (opcional)</label>
          <input type="time" value={time} onChange={e => setTime(e.target.value)} />
        </div>
        <div className={styles.row}>
          <label>Frecuencia</label>
          <div className={styles.freqMode}>
            <button
              type="button"
              className={freqMode === 'daily' ? styles.active : ''}
              onClick={() => setFreqMode('daily')}
            >
              Diario
            </button>
            <button
              type="button"
              className={freqMode === 'custom' ? styles.active : ''}
              onClick={() => setFreqMode('custom')}
            >
              Días específicos
            </button>
          </div>
        </div>
      </div>

      {freqMode === 'custom' && (
        <div className={styles.row}>
          <label>Días</label>
          <div className={styles.freqDays}>
            {DOW.map((label, idx) => (
              <button
                type="button"
                key={label}
                className={`${styles.dayChip} ${customDays.includes(idx) ? styles.selected : ''}`}
                onClick={() => toggleDay(idx)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      <button type="submit" className={styles.submit}>Agregar hábito</button>
    </form>
  )
}

export default AddHabitForm