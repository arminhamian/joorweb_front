import { fa, money } from './format.ts'

const plot = { width: 760, height: 240, top: 16, bottom: 28 }

function yOf(value: number, max: number): number {
  const inner = plot.height - plot.top - plot.bottom
  return plot.top + inner - (value / max) * inner
}

function AxisLabel({ x, y, children, anchor }: { x: number; y: number; children: string; anchor: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fontSize="11" fill="currentColor" fillOpacity="0.55" textAnchor={anchor}>
      {children}
    </text>
  )
}

export function LineChart({ values, labels }: { values: number[]; labels: string[] }) {
  const padLeft = 16
  const padRight = 88
  const max = Math.max(...values, 0) * 1.1 || 1
  const step = (plot.width - padLeft - padRight) / Math.max(1, values.length - 1)
  const points = values.map((value, index) => [padLeft + index * step, yOf(value, max)] as const)
  const line = points.map((point, index) => `${index ? 'L' : 'M'}${point[0].toFixed(1)},${point[1].toFixed(1)}`).join(' ')
  const every = Math.ceil(labels.length / 6)
  const grid = [0, 0.25, 0.5, 0.75, 1]
  return (
    <div className="pp-chart-block">
      <p className="pp-chart-legend"><span><i style={{ background: '#6366f1' }} /> مبلغ</span></p>
      <svg viewBox={`0 0 ${plot.width} ${plot.height}`} className="pp-chart pp-line" role="img" aria-label="نمودار خطی روند مبلغ روزانه">
        {grid.map((fraction) => {
          const y = yOf(max * fraction, max)
          return (
            <g key={fraction}>
              <line x1={padLeft} x2={plot.width - padRight} y1={y} y2={y} stroke="currentColor" strokeOpacity="0.08" />
              <AxisLabel x={plot.width - 8} y={y + 4} anchor="end">{money(max * fraction)}</AxisLabel>
            </g>
          )
        })}
        <path d={line} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((point, index) => (
          <g key={labels[index] ?? index}>
            <circle cx={point[0]} cy={point[1]} r={index === points.length - 1 ? 4 : 2.5} fill="#6366f1" />
            <title>{`${labels[index] ?? ''} · ${money(values[index] ?? 0)} تومان`}</title>
          </g>
        ))}
        {labels.map((label, index) => index % every === 0 ? (
          <AxisLabel key={`${label}-${index}`} x={points[index]?.[0] ?? 0} y={plot.height - 6} anchor="middle">{label}</AxisLabel>
        ) : null)}
      </svg>
    </div>
  )
}

export function ColumnChart({ parts }: { parts: readonly [string, number, string][] }) {
  const padLeft = 28
  const padRight = 16
  const max = Math.max(...parts.map((part) => part[1]), 0) * 1.15 || 1
  const slot = (plot.width - padLeft - padRight) / Math.max(1, parts.length)
  const barWidth = Math.min(72, slot * 0.46)
  const grid = [0, 0.5, 1]
  return (
    <div className="pp-chart-block">
      <p className="pp-chart-legend">
        <span>تعداد</span>
        {parts.map(([label, , color]) => (
          <span key={label}><i style={{ background: color }} /> {label}</span>
        ))}
      </p>
      <svg viewBox={`0 0 ${plot.width} ${plot.height}`} className="pp-chart pp-columns" role="img" aria-label="نمودار ستونی تعداد فروشگاه به تفکیک طرح">
        {grid.map((fraction) => {
          const y = yOf(max * fraction, max)
          return (
            <g key={fraction}>
              <line x1={padLeft} x2={plot.width - padRight} y1={y} y2={y} stroke="currentColor" strokeOpacity="0.08" />
              <AxisLabel x={4} y={y + 4} anchor="start">{fa(Math.round(max * fraction))}</AxisLabel>
            </g>
          )
        })}
        {parts.map(([label, value, color], index) => {
          const x = padLeft + slot * index + (slot - barWidth) / 2
          const y = yOf(value, max)
          const base = yOf(0, max)
          return (
            <g key={label}>
              <rect x={x} y={y} width={barWidth} height={Math.max(0, base - y)} rx="8" fill={color} />
              <AxisLabel x={x + barWidth / 2} y={y - 6} anchor="middle">{fa(value)}</AxisLabel>
              <AxisLabel x={x + barWidth / 2} y={plot.height - 6} anchor="middle">{label}</AxisLabel>
              <title>{`${label} · ${fa(value)}`}</title>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
