import { computeCategoryStats } from '../../utils/habitLogic'
import styles from './WheelChart.module.css'

function polar(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function wedgePath(cx, cy, r, startAngle, endAngle) {
  const p1 = polar(cx, cy, r, startAngle)
  const p2 = polar(cx, cy, r, endAngle)
  const large = endAngle - startAngle > 180 ? 1 : 0
  return `M ${cx} ${cy} L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} Z`
}

const PERIODS = [
  { key: 'day', label: 'Hoy' },
  { key: 'week', label: 'Semana' },
  { key: 'month', label: 'Mes' },
]

function WheelChart({ categories, habits, logs, period, onPeriodChange }) {
  const stats = computeCategoryStats(categories, habits, logs, period)
  const cx = 120, cy = 120, minR = 26, maxR = 95
  const n = categories.length || 1
  const angleStep = 360 / n

  return (
    <div>
      <div className={styles.head}>
        <h2>Balance</h2>
        <div className={styles.toggle}>
          {PERIODS.map(p => (
            <button
              key={p.key}
              className={period === p.key ? styles.active : ''}
              onClick={() => onPeriodChange(p.key)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.svgWrap}>
        <svg viewBox="0 0 240 240" width="220" height="220">
          {[0.25, 0.5, 0.75, 1].map(f => (
            <circle
              key={f}
              cx={cx} cy={cy}
              r={minR + (maxR - minR) * f}
              fill="none" stroke="#302E38" strokeWidth="1"
            />
          ))}
          {categories.map((c, i) => {
            const st = stats[c.id] || { scheduled: 0, done: 0 }
            const pct = st.scheduled > 0 ? st.done / st.scheduled : 0
            const r = Math.max(minR + (maxR - minR) * pct, minR * 0.55)
            const start = i * angleStep
            const end = (i + 1) * angleStep - 4
            return (
              <path key={c.id} d={wedgePath(cx, cy, r, start, end)} fill={c.color} opacity="0.85" />
            )
          })}
          <circle cx={cx} cy={cy} r={minR * 0.55} fill="#16151A" stroke="#302E38" strokeWidth="1" />
        </svg>
      </div>

      <div className={styles.legend}>
        {categories.map(c => {
          const st = stats[c.id] || { scheduled: 0, done: 0 }
          const pct = st.scheduled > 0 ? Math.round((st.done / st.scheduled) * 100) : 0
          return (
            <div key={c.id} className={styles.legendRow}>
              <span className={styles.legendDot} style={{ background: c.color }} />
              <span className={styles.legendName}>{c.name}</span>
              <span className={styles.legendPct}>{pct}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default WheelChart