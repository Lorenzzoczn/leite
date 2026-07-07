// Datas como strings ISO (AAAA-MM-DD), sempre no fuso local.

export function toISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function fromISO(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}

export function hojeISO() {
  return toISO(new Date())
}

export function addDias(iso, n) {
  const d = fromISO(iso)
  d.setDate(d.getDate() + n)
  return toISO(d)
}

export function diasEntre(iniISO, fimISO) {
  return Math.round((fromISO(fimISO) - fromISO(iniISO)) / 86400000) + 1
}

const DIAS_SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
const MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

export function formatarCurto(iso) {
  const d = fromISO(iso)
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function formatarLongo(iso) {
  const d = fromISO(iso)
  return `${DIAS_SEMANA[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`
}

export function formatarDiaMes(iso) {
  const d = fromISO(iso)
  return `${d.getDate()} de ${MESES_CURTOS[d.getMonth()]}`
}

export function nomeMesAno(iso) {
  const d = fromISO(iso)
  return `${MESES[d.getMonth()]} de ${d.getFullYear()}`
}

export function litrosBR(n, decimais = 0) {
  return n.toLocaleString('pt-BR', {
    minimumFractionDigits: decimais,
    maximumFractionDigits: decimais,
  })
}

// ---------- Dados de demonstração ----------
// ~45 dias realistas: base com leve tendência de alta, variação natural
// e duas quedas explicadas por observação.

export function gerarDadosDemo() {
  const hoje = hojeISO()
  const dias = 45
  const entradas = []
  for (let i = dias - 1; i >= 0; i--) {
    const data = addDias(hoje, -i)
    const t = dias - 1 - i // 0 .. 44
    let litros =
      208 +
      t * 0.55 + // leve tendência de alta
      Math.sin(t / 3.1) * 9 +
      Math.sin(t / 1.3) * 6 +
      ((t * 37) % 13) - 6 // ruído determinístico

    let obs = ''
    if (i === 17) {
      litros -= 32
      obs = 'Duas vacas doentes, apartadas do lote'
    }
    if (i === 6) {
      litros -= 24
      obs = 'Chuva forte, ordenha da tarde atrasou'
    }

    litros = Math.max(180, Math.min(260, Math.round(litros)))
    entradas.push({
      id: `demo-${data}`,
      data,
      litros,
      ordenhas: t % 9 === 4 ? 3 : 2,
      obs,
    })
  }
  return entradas
}

// ---------- Períodos ----------

export const PERIODOS = [
  { id: '7d', rotulo: '7 dias' },
  { id: '30d', rotulo: '30 dias' },
  { id: 'mesAtual', rotulo: 'Este mês' },
  { id: 'mesAnterior', rotulo: 'Mês passado' },
  { id: 'custom', rotulo: 'Escolher datas' },
]

export function intervaloDoPeriodo(id, custom) {
  const hoje = hojeISO()
  const d = fromISO(hoje)
  if (id === '7d') return { ini: addDias(hoje, -6), fim: hoje }
  if (id === '30d') return { ini: addDias(hoje, -29), fim: hoje }
  if (id === 'mesAtual') {
    return { ini: toISO(new Date(d.getFullYear(), d.getMonth(), 1)), fim: hoje }
  }
  if (id === 'mesAnterior') {
    return {
      ini: toISO(new Date(d.getFullYear(), d.getMonth() - 1, 1)),
      fim: toISO(new Date(d.getFullYear(), d.getMonth(), 0)),
    }
  }
  // personalizado
  if (custom?.ini && custom?.fim && custom.ini <= custom.fim) {
    return { ini: custom.ini, fim: custom.fim }
  }
  return { ini: addDias(hoje, -6), fim: hoje }
}

export function intervaloAnterior({ ini, fim }) {
  const n = diasEntre(ini, fim)
  return { ini: addDias(ini, -n), fim: addDias(ini, -1) }
}

// ---------- Estatísticas ----------

export function entradasNoIntervalo(entradas, { ini, fim }) {
  return entradas.filter((e) => e.data >= ini && e.data <= fim)
}

export function calcularEstatisticas(entradas, intervalo, vacas) {
  const doPeriodo = entradasNoIntervalo(entradas, intervalo)
  const anteriores = entradasNoIntervalo(entradas, intervaloAnterior(intervalo))

  const total = doPeriodo.reduce((s, e) => s + e.litros, 0)
  const diasRegistrados = doPeriodo.length
  const media = diasRegistrados ? total / diasRegistrados : 0

  let melhor = null
  let pior = null
  for (const e of doPeriodo) {
    if (!melhor || e.litros > melhor.litros) melhor = e
    if (!pior || e.litros < pior.litros) pior = e
  }

  const totalAnt = anteriores.reduce((s, e) => s + e.litros, 0)
  const mediaAnt = anteriores.length ? totalAnt / anteriores.length : 0
  // Comparamos médias diárias — mais justo quando os períodos têm
  // quantidades diferentes de dias registrados.
  const variacao = mediaAnt > 0 ? ((media - mediaAnt) / mediaAnt) * 100 : null

  const porVaca = vacas > 0 && media > 0 ? media / vacas : null

  return { total, media, diasRegistrados, melhor, pior, variacao, porVaca }
}

// Série diária para o gráfico de linha (dias sem registro ficam nulos)
export function serieDiaria(entradas, { ini, fim }) {
  const mapa = new Map(entradas.map((e) => [e.data, e.litros]))
  const serie = []
  let d = ini
  while (d <= fim) {
    serie.push({ data: d, rotulo: formatarCurto(d), litros: mapa.get(d) ?? null })
    d = addDias(d, 1)
  }
  return serie
}

// Totais por semana (blocos de 7 dias a partir do início do intervalo)
export function totaisSemanais(entradas, { ini, fim }) {
  const doPeriodo = entradasNoIntervalo(entradas, { ini, fim })
  const semanas = new Map()
  for (const e of doPeriodo) {
    const idx = Math.floor((fromISO(e.data) - fromISO(ini)) / 86400000 / 7)
    if (!semanas.has(idx)) {
      const iniSem = addDias(ini, idx * 7)
      const fimSem = addDias(ini, Math.min(idx * 7 + 6, diasEntre(ini, fim) - 1))
      semanas.set(idx, {
        rotulo: `${formatarCurto(iniSem)} a ${formatarCurto(fimSem)}`,
        total: 0,
      })
    }
    semanas.get(idx).total += e.litros
  }
  return [...semanas.entries()].sort((a, b) => a[0] - b[0]).map(([, s]) => s)
}

// Meses presentes nos lançamentos, para o filtro do histórico
export function mesesDisponiveis(entradas) {
  const meses = new Set(entradas.map((e) => e.data.slice(0, 7)))
  return [...meses].sort().reverse()
}
