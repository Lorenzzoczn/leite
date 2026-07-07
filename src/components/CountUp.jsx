import { useEffect, useRef, useState } from 'react'
import { litrosBR } from '../dados'

export function usePrefereMenosMovimento() {
  const [prefere, setPrefere] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const ouvir = (e) => setPrefere(e.matches)
    mq.addEventListener('change', ouvir)
    return () => mq.removeEventListener('change', ouvir)
  }, [])
  return prefere
}

export function useContagem(alvo, { duracao = 900, decimais = 0 } = {}) {
  const menosMovimento = usePrefereMenosMovimento()
  const anterior = useRef(0)
  const [valor, setValor] = useState(0)

  useEffect(() => {
    if (menosMovimento) {
      anterior.current = alvo
      setValor(alvo)
      return
    }
    const de = anterior.current
    anterior.current = alvo
    const inicio = performance.now()
    let raf
    const passo = (t) => {
      const p = Math.min((t - inicio) / duracao, 1)
      const suave = 1 - Math.pow(1 - p, 3)
      setValor(de + (alvo - de) * suave)
      if (p < 1) raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [alvo, duracao, menosMovimento])

  return litrosBR(valor, decimais)
}

export function NumeroAnimado({ valor, decimais = 0, className = '' }) {
  const texto = useContagem(valor, { decimais })
  return <span className={className}>{texto}</span>
}
