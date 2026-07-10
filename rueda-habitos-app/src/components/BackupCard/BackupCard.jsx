import { useRef } from 'react'
import styles from './BackupCard.module.css'

function BackupCard({ categories, habits, logs, onImport }) {
  const fileInputRef = useRef(null)

  function handleExport() {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      categories,
      habits,
      logs,
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rueda-de-habitos-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  async function handleImportFile(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      const text = await file.text()
      const data = JSON.parse(text)
      if (!confirm('Esto reemplazará tus categorías, hábitos y registros actuales. ¿Continuar?')) return
      onImport(data)
    } catch (err) {
      alert('Ese archivo no es un respaldo válido.')
    }
  }

  return (
    <div>
      <h2 className={styles.title}>Respaldo</h2>
      <p className={styles.hint}>💾 Guardado en este navegador</p>
      <div className={styles.actions}>
        <button className={styles.btn} onClick={handleExport}>⬇ Exportar</button>
        <button className={styles.btn} onClick={() => fileInputRef.current.click()}>⬆ Importar</button>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        className={styles.hiddenInput}
        onChange={handleImportFile}
      />
    </div>
  )
}

export default BackupCard