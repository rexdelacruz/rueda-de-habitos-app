import WheelChart from '../WheelChart/WheelChart'
import StreakList from '../StreakList/StreakList'
import BackupCard from '../BackupCard/BackupCard'
import styles from './Sidebar.module.css'

function Sidebar({ categories, habits, logs, period, onPeriodChange, onImport }) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.eyebrow}>Tracker personal</span>
        <h1>Rueda de la Vida</h1>
      </div>

      <div className={styles.card}>
        <WheelChart
          categories={categories}
          habits={habits}
          logs={logs}
          period={period}
          onPeriodChange={onPeriodChange}
        />
      </div>

      <div className={styles.card}>
        <StreakList habits={habits} categories={categories} logs={logs} />
      </div>

      <div className={styles.card}>
        <BackupCard categories={categories} habits={habits} logs={logs} onImport={onImport} />
      </div>
    </aside>
  )
}

export default Sidebar