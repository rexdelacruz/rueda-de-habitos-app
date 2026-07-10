import styles from './Tabs.module.css'

const TABS = [
  { key: 'hoy', label: 'Hoy' },
  { key: 'calendario', label: 'Calendario' },
  { key: 'habitos', label: 'Hábitos' },
]

function Tabs({ active, onChange }) {
  return (
    <div className={styles.tabs}>
      {TABS.map(tab => (
        <button
          key={tab.key}
          className={active === tab.key ? styles.active : ''}
          onClick={() => onChange(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default Tabs