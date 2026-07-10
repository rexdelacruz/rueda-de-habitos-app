import { useState } from 'react'
import { PALETTE } from '../../data/constants'
import styles from './CategoryRow.module.css'

function CategoryRow({ category, inUse, onRename, onRecolor, onDelete }) {
  const [pickerOpen, setPickerOpen] = useState(false)

  function handleDelete() {
    if (inUse) {
      alert('Esta categoría tiene hábitos asignados. Reasigna o elimina esos hábitos primero.')
      return
    }
    onDelete(category.id)
  }

  return (
    <div className={styles.row}>
      <button
        className={styles.swatch}
        style={{ background: category.color }}
        onClick={() => setPickerOpen(!pickerOpen)}
      />
      <input
        type="text"
        value={category.name}
        onChange={e => onRename(category.id, e.target.value)}
      />
      <button className={styles.iconBtn} onClick={handleDelete} title="Eliminar categoría">✕</button>

      {pickerOpen && (
        <div className={styles.popover}>
          {PALETTE.map(color => (
            <button
              key={color}
              className={`${styles.swatchOpt} ${color.toLowerCase() === category.color.toLowerCase() ? styles.selected : ''}`}
              style={{ background: color }}
              onClick={() => { onRecolor(category.id, color); setPickerOpen(false) }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CategoryRow