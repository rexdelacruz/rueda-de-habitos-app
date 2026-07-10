import { useState } from "react";
import styles from './HabitRow.module.css'

function HabitRow({ habit, category, entry, streak, onToggle, onNoteChange }) {
    const [noteOpen, setNoteOpen] = useState(false)
    const done = entry?.done || false
    const note = entry?.note || ''
    const color = category ? category.color : '#888'

    return (
        < div className={`${styles.row} ${done ? styles.done : ''}`}>
            <button className={styles.check}
            style={{background: done ? color : 'transparent', borderColor: done ? color : undefined }}
            onClick={() => onToggle(habit.id)}
            >
                {done ? '✓' : ''}
            </button>

            <div className={styles.main}>
                <div className={styles.top}>
                    <span className={styles.dot} style={{background: color }}/>
                    <span className={styles.name}>{habit.name}</span>
                </div>
                <div className={styles.meta}>
                    <span>{category ? category.name : 'Sin categoría'}</span>
                    {habit.time && <span>{habit.time}</span>}
                </div>

                <button className={styles.noteToggle} onClick={() => setNoteOpen(!noteOpen)}>
                    📝 {note ? 'ver nota' : 'agregar nota'}
                </button>
                {noteOpen && (
                    <textarea
                        className={styles.noteBox}
                        value={note}
                        onChange={e => onNoteChange(habit.id, e.target.value)}
                        placeholder="Nota rápida..."
                    />
                )}
            </div>

            <div className={`${styles.streak} ${streak >= 3 ? styles.hot : ''}`}>
                {streak >= 3 ? '🔥' : ''}{streak > 0 ? `${streak}d` : ''}
            </div>
        </div>
    )
}

export default HabitRow