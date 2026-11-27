import { describeVisual } from '../content/questionBanks/visuals'
import './QuestionVisual.css'

// Draws a question's `visual` (built by content/questionBanks/visuals.js)
// above its prompt. Everything is plain HTML/SVG + emoji so it themes with
// the page's CSS variables in light and dark mode.

function chunks(n, size) {
  const out = []
  for (let left = n; left > 0; left -= size) out.push(Math.min(size, left))
  return out
}

/** Smaller emoji the more there are, so big counts still fit the card. */
function densityClass(n) {
  if (n > 20) return 'is-dense'
  if (n > 10) return 'is-busy'
  return ''
}

function Items({ emoji, n, perRow = 5, crossedFrom = Infinity, density = densityClass(n) }) {
  return (
    <div className={`qv-items ${density}`}>
      {chunks(n, perRow).map((size, r) => (
        <div className="qv-items-row" key={r}>
          {Array.from({ length: size }, (_, col) => {
            const i = r * perRow + col
            return (
              <span key={i} className={`qv-item ${i >= crossedFrom ? 'is-crossed' : ''}`} style={{ '--i': i }}>
                {emoji}
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function ClockFace({ h, m, label }) {
  const hourAngle = (((h % 12) + m / 60) * 30 * Math.PI) / 180
  const minuteAngle = (m * 6 * Math.PI) / 180
  const at = (angle, r) => ({ x: 60 + r * Math.sin(angle), y: 60 - r * Math.cos(angle) })
  const hourTip = at(hourAngle, 20)
  const minuteTip = at(minuteAngle, 31)
  return (
    <figure className="qv-clock">
      <svg viewBox="0 0 120 120" className="qv-clock-svg">
        <circle cx="60" cy="60" r="57" className="qv-clock-rim" />
        <circle cx="60" cy="60" r="51" className="qv-clock-face" />
        {Array.from({ length: 60 }, (_, i) => {
          const a = (i * 6 * Math.PI) / 180
          const major = i % 5 === 0
          const from = at(a, major ? 46 : 48)
          const to = at(a, 50)
          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className={major ? 'qv-clock-tick is-major' : 'qv-clock-tick'}
            />
          )
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const n = i + 1
          const p = at((n * 30 * Math.PI) / 180, 39)
          return (
            <text key={n} x={p.x} y={p.y} className="qv-clock-num" textAnchor="middle" dominantBaseline="central">
              {n}
            </text>
          )
        })}
        <line x1="60" y1="60" x2={minuteTip.x} y2={minuteTip.y} className="qv-clock-minute" />
        <line x1="60" y1="60" x2={hourTip.x} y2={hourTip.y} className="qv-clock-hour" />
        <circle cx="60" cy="60" r="4.5" className="qv-clock-pin" />
      </svg>
      {label && <figcaption className="qv-caption">{label}</figcaption>}
    </figure>
  )
}

function Clocks({ clocks }) {
  return (
    <div className="qv-clocks">
      {clocks.map((c, i) => (
        <div className="qv-clocks-item" key={i}>
          {i > 0 && (
            <span className="qv-arrow" aria-hidden="true">
              ➜
            </span>
          )}
          <ClockFace {...c} />
        </div>
      ))}
    </div>
  )
}

function Groups({ emoji, a, op, b }) {
  if (op === '-') return <Items emoji={emoji} n={a} crossedFrom={a - b} />
  // Both groups share one row on a phone, so size them by the total.
  const density = a + b > 5 ? 'is-busy' : ''
  return (
    <div className="qv-groups">
      <Items emoji={emoji} n={a} density={density} />
      <span className="qv-op">+</span>
      <Items emoji={emoji} n={b} density={density} />
    </div>
  )
}

function TenFrame({ filled, total }) {
  return (
    <div className="qv-tenframe" style={{ '--cols': Math.min(total, 5) }}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`qv-cell ${i < filled ? 'is-filled' : ''}`} style={{ '--i': i }} />
      ))}
    </div>
  )
}

function Row({ items }) {
  return (
    <div className="qv-row">
      <div className="qv-row-items">
        {items.map((item, i) => (
          <span key={i} className="qv-row-item" style={{ '--i': i }}>
            {item}
          </span>
        ))}
      </div>
      <div className="qv-row-ends">
        <span>⬅ left</span>
        <span>right ➡</span>
      </div>
    </div>
  )
}

function NumberLine({ from, to, mark }) {
  const numbers = Array.from({ length: to - from + 1 }, (_, i) => from + i)
  return (
    <div className="qv-numberline">
      {numbers.map((n) => (
        <span key={n} className={`qv-nl-cell ${n === mark ? 'is-mark' : ''}`}>
          {n === mark ? '?' : n}
        </span>
      ))}
    </div>
  )
}

function Blocks({ hundreds, tens, ones }) {
  return (
    <div className="qv-blocks">
      {hundreds > 0 && (
        <div className="qv-block-group">
          {Array.from({ length: hundreds }, (_, i) => (
            <span key={i} className="qv-flat" />
          ))}
        </div>
      )}
      {tens > 0 && (
        <div className="qv-block-group">
          {Array.from({ length: tens }, (_, i) => (
            <span key={i} className="qv-rod" />
          ))}
        </div>
      )}
      {ones > 0 && (
        <div className="qv-block-group qv-ones">
          {Array.from({ length: ones }, (_, i) => (
            <span key={i} className="qv-cube" />
          ))}
        </div>
      )}
    </div>
  )
}

function Chart({ title, children, footer }) {
  return (
    <div className="qv-chart">
      {title && <p className="qv-chart-title">{title}</p>}
      <div className="qv-chart-rows">{children}</div>
      {footer && <p className="qv-chart-key">{footer}</p>}
    </div>
  )
}

function Pictograph({ title, rows, note }) {
  return (
    <Chart title={title} footer={note}>
      {rows.map((r) => (
        <div className="qv-chart-row" key={r.label}>
          <span className="qv-chart-label">{r.label}</span>
          <span className="qv-chart-icons">
            {Array.from({ length: r.n }, (_, i) => (
              <span key={i} className="qv-item" style={{ '--i': i }}>
                {r.icon}
              </span>
            ))}
          </span>
        </div>
      ))}
    </Chart>
  )
}

const BAR_COLORS = ['var(--char-4)', 'var(--char-1)', 'var(--char-3)', 'var(--char-2)', 'var(--char-5)']

function Bars({ title, rows }) {
  const max = Math.max(...rows.map((r) => r.value))
  return (
    <Chart title={title}>
      {rows.map((r, i) => (
        <div className="qv-chart-row" key={r.label}>
          <span className="qv-chart-label">{r.label}</span>
          <span className="qv-bar-track">
            <span
              className="qv-bar"
              style={{ width: `${(r.value / max) * 100}%`, background: BAR_COLORS[i % BAR_COLORS.length], '--i': i }}
            />
            <span className="qv-bar-value">{r.value}</span>
          </span>
        </div>
      ))}
    </Chart>
  )
}

function TallyMarks({ n }) {
  const groupsOfFive = chunks(n, 5)
  return (
    <span className="qv-tally">
      {groupsOfFive.map((size, g) => (
        <svg key={g} viewBox="0 0 34 26" className="qv-tally-group">
          {Array.from({ length: Math.min(size, 4) }, (_, i) => (
            <line key={i} x1={5 + i * 7} y1="3" x2={5 + i * 7} y2="23" />
          ))}
          {size === 5 && <line x1="1" y1="20" x2="30" y2="6" />}
        </svg>
      ))}
    </span>
  )
}

function Tally({ title, rows }) {
  return (
    <Chart title={title}>
      {rows.map((r) => (
        <div className="qv-chart-row" key={r.label}>
          <span className="qv-chart-label">{r.label}</span>
          <TallyMarks n={r.n} />
        </div>
      ))}
    </Chart>
  )
}

function Compare({ items }) {
  return (
    <div className="qv-compare">
      {items.map((item, i) => (
        <figure key={i} className="qv-card" style={{ '--i': i }}>
          <span className="qv-card-icon">{item.icon}</span>
          {item.label && <figcaption className="qv-caption">{item.label}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function Ruler({ icon, cm }) {
  const max = Math.max(10, cm + 2)
  const left = 12
  const unit = (300 - left * 2) / max
  return (
    <svg viewBox="0 0 300 92" className="qv-ruler">
      <rect x={left} y="14" width={cm * unit} height="18" rx="9" className="qv-ruler-object" />
      <text x={left + (cm * unit) / 2} y="23" className="qv-ruler-icon" textAnchor="middle" dominantBaseline="central">
        {icon}
      </text>
      <line x1={left} y1="8" x2={left} y2="40" className="qv-ruler-guide" />
      <line x1={left + cm * unit} y1="8" x2={left + cm * unit} y2="40" className="qv-ruler-guide" />
      <rect x="2" y="42" width="296" height="46" rx="6" className="qv-ruler-body" />
      {Array.from({ length: max * 2 + 1 }, (_, i) => {
        const x = left + (i / 2) * unit
        const whole = i % 2 === 0
        return <line key={i} x1={x} y1="42" x2={x} y2={whole ? 58 : 51} className="qv-ruler-tick" />
      })}
      {Array.from({ length: max + 1 }, (_, n) => (
        <text key={n} x={left + n * unit} y="72" className="qv-ruler-num" textAnchor="middle">
          {n}
        </text>
      ))}
      <text x="290" y="84" className="qv-ruler-unit" textAnchor="end">
        cm
      </text>
    </svg>
  )
}

function Route({ stops, legs }) {
  return (
    <div className="qv-route">
      {stops.map((stop, i) => (
        <div className="qv-route-part" key={i}>
          {i > 0 && (
            <span className="qv-route-leg">
              <span className="qv-route-label">{legs[i - 1]}</span>
            </span>
          )}
          <span className="qv-route-stop">{stop}</span>
        </div>
      ))}
    </div>
  )
}

function ArrayGrid({ emoji, rows, cols }) {
  return (
    <div className={`qv-array ${densityClass(rows * cols)}`} style={{ '--cols': cols }}>
      {Array.from({ length: rows * cols }, (_, i) => (
        <span key={i} className="qv-item" style={{ '--i': i }}>
          {emoji}
        </span>
      ))}
    </div>
  )
}

function Share({ emoji, total, people }) {
  return (
    <div className="qv-share">
      <Items emoji={emoji} n={total} perRow={6} density={total > 18 ? 'is-dense' : 'is-busy'} />
      <div className="qv-share-people">
        {people.map((p, i) => (
          <span key={i} className="qv-share-person">
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}

function Vertical({ a, op, b }) {
  const sign = op === 'x' ? '×' : op === '-' ? '−' : '+'
  const width = Math.max(String(a).length, String(b).length) + 1
  return (
    <div className="qv-vertical" style={{ '--w': width }}>
      <span className="qv-v-line">{a}</span>
      <span className="qv-v-line">
        <span className="qv-v-op">{sign}</span>
        {b}
      </span>
      <span className="qv-v-rule" />
      <span className="qv-v-line qv-v-answer">?</span>
    </div>
  )
}

const RENDERERS = {
  clock: Clocks,
  count: Items,
  groups: Groups,
  tenframe: TenFrame,
  row: Row,
  numberline: NumberLine,
  blocks: Blocks,
  pictograph: Pictograph,
  bars: Bars,
  tally: Tally,
  compare: Compare,
  ruler: Ruler,
  route: Route,
  array: ArrayGrid,
  share: Share,
  vertical: Vertical,
}

export function QuestionVisual({ visual }) {
  const Renderer = visual && RENDERERS[visual.type]
  if (!Renderer) return null
  const { type, ...props } = visual
  return (
    <div
      className={`question-visual qv-${type}-wrap`}
      data-testid="question-visual"
      role="img"
      aria-label={describeVisual(visual)}
    >
      <Renderer {...props} />
    </div>
  )
}
