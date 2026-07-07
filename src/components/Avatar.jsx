const CORES = ['#1e4d36', '#2d6ba6', '#7a5c43', '#b06a1c', '#2e8b57']

export function iniciaisDe(nome) {
  const partes = nome.trim().split(/\s+/)
  if (!partes[0]) return '?'
  const primeira = partes[0][0]
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : ''
  return (primeira + ultima).toUpperCase()
}

export function corDoNome(nome) {
  let h = 0
  for (const c of nome) h = (h * 31 + c.charCodeAt(0)) % 997
  return CORES[h % CORES.length]
}

export default function Avatar({ nome, tamanho = 44 }) {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center rounded-full font-corpo font-bold text-leite select-none"
      style={{
        width: tamanho,
        height: tamanho,
        backgroundColor: corDoNome(nome),
        fontSize: tamanho * 0.38,
      }}
    >
      {iniciaisDe(nome)}
    </div>
  )
}
