import { useEffect } from 'react'
import { formatarDiaMes, litrosBR } from '../dados'

const PARTICULAS = [
  { cx: -70, cy: -55, cor: '#2e8b57', forma: 'rounded-full' },
  { cx: 62, cy: -70, cor: '#b06a1c', forma: 'rounded-sm' },
  { cx: -48, cy: -90, cor: '#2d6ba6', forma: 'rounded-sm' },
  { cx: 80, cy: -30, cor: '#2e8b57', forma: 'rounded-full' },
  { cx: -85, cy: -10, cor: '#b06a1c', forma: 'rounded-full' },
  { cx: 40, cy: -95, cor: '#7a5c43', forma: 'rounded-sm' },
  { cx: -25, cy: -105, cor: '#b06a1c', forma: 'rounded-full' },
  { cx: 90, cy: -60, cor: '#2d6ba6', forma: 'rounded-sm' },
  { cx: -95, cy: -40, cor: '#2e8b57', forma: 'rounded-sm' },
  { cx: 20, cy: -80, cor: '#2d6ba6', forma: 'rounded-full' },
]

export default function Celebracao({ litros, data, aoTerminar }) {
  useEffect(() => {
    const t = setTimeout(aoTerminar, 1800)
    return () => clearTimeout(t)
  }, [aoTerminar])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-tinta/25 p-6"
      role="status"
      aria-live="polite"
    >
      <div className="anim-surgir relative flex flex-col items-center rounded-3xl bg-nata px-10 py-9 text-center shadow-cartao-alto">
        <div className="relative">
          {PARTICULAS.map((p, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`confete absolute left-1/2 top-1/2 h-2.5 w-2.5 ${p.forma}`}
              style={{ '--cx': `${p.cx}px`, '--cy': `${p.cy}px`, backgroundColor: p.cor }}
            />
          ))}
          <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
            <circle
              className="check-circulo"
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="#2e8b57"
              strokeWidth="5"
              strokeLinecap="round"
              transform="rotate(-90 40 40)"
            />
            <path
              className="check-traco"
              d="M26,41 L36,51 L56,30"
              fill="none"
              stroke="#2e8b57"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="mt-4 font-display text-2xl font-semibold text-pasto">
          Produção registrada!
        </p>
        <p className="mt-1 text-terra">
          <strong className="font-bold text-tinta">{litrosBR(litros)} litros</strong> em{' '}
          {formatarDiaMes(data)}
        </p>
      </div>
    </div>
  )
}
