import { useEffect, useMemo, useState } from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import {
  Plus,
  TrendingUp,
  TrendingDown,
  Droplets,
  Sun,
  CloudRain,
  Milk,
  Target,
  Info,
  CalendarDays,
} from 'lucide-react'
import {
  PERIODOS,
  intervaloDoPeriodo,
  calcularEstatisticas,
  serieDiaria,
  totaisSemanais,
  formatarDiaMes,
  formatarCurto,
  litrosBR,
  hojeISO,
  addDias,
} from '../dados'
import { NumeroAnimado, usePrefereMenosMovimento } from './CountUp'
import Avatar from './Avatar'
import Tanque from './Tanque'

function saudacao() {
  const h = new Date().getHours()
  if (h < 12) return 'Bom dia'
  if (h < 18) return 'Boa tarde'
  return 'Boa noite'
}

function TooltipGrafico({ active, payload, label }) {
  if (!active || !payload?.length || payload[0].value == null) return null
  return (
    <div className="rounded-xl border border-palha bg-nata px-3.5 py-2.5 shadow-cartao">
      <p className="font-display text-lg font-semibold text-pasto num-tabular">
        {litrosBR(payload[0].value)} L
      </p>
      <p className="text-xs font-semibold text-terra">{label}</p>
    </div>
  )
}

function CartaoEstatistica({ Icone, rotulo, children, atraso = 0 }) {
  return (
    <div
      className="anim-surgir rounded-2xl bg-nata p-4 shadow-cartao transition-shadow hover:shadow-cartao-alto"
      style={{ animationDelay: `${atraso}ms` }}
    >
      <p className="flex items-center gap-1.5 text-sm font-bold text-terra">
        <Icone size={16} aria-hidden="true" />
        {rotulo}
      </p>
      <div className="mt-1.5">{children}</div>
    </div>
  )
}

function Skeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-4">
      <div className="flex gap-2">
        {[88, 88, 96, 110].map((w, i) => (
          <div key={i} className="skeleton h-11" style={{ width: w }} />
        ))}
      </div>
      <div className="skeleton h-44 rounded-3xl" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton h-24 rounded-2xl" />
        ))}
      </div>
      <div className="skeleton h-64 rounded-3xl" />
    </div>
  )
}

export default function Dashboard({
  perfil,
  entradas,
  meta,
  aoDefinirMeta,
  aoNavegar,
  temDemo,
  aoLimparDemo,
}) {
  const [periodo, setPeriodo] = useState('7d')
  const [custom, setCustom] = useState({ ini: addDias(hojeISO(), -13), fim: hojeISO() })
  const [carregando, setCarregando] = useState(true)
  const [metaInput, setMetaInput] = useState('')
  const [editandoMeta, setEditandoMeta] = useState(false)
  const menosMovimento = usePrefereMenosMovimento()

  useEffect(() => {
    const t = setTimeout(() => setCarregando(false), 650)
    return () => clearTimeout(t)
  }, [])

  const intervalo = useMemo(
    () => intervaloDoPeriodo(periodo, custom),
    [periodo, custom]
  )
  const stats = useMemo(
    () => calcularEstatisticas(entradas, intervalo, perfil.vacas),
    [entradas, intervalo, perfil.vacas]
  )
  const serie = useMemo(() => serieDiaria(entradas, intervalo), [entradas, intervalo])
  const semanas = useMemo(() => totaisSemanais(entradas, intervalo), [entradas, intervalo])

  const subiu = stats.variacao != null && stats.variacao >= 0
  const progresso = meta > 0 ? stats.total / meta : 0

  function definirMeta(e) {
    e.preventDefault()
    const valor = Number(metaInput.replace(',', '.'))
    if (!Number.isNaN(valor) && valor > 0) {
      aoDefinirMeta(Math.round(valor))
      setMetaInput('')
      setEditandoMeta(false)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Cabeçalho */}
      <header className="anim-surgir flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-bold leading-tight text-pasto">
            {saudacao()}, {perfil.nome.split(' ')[0]}
          </h1>
          <p className="truncate text-terra">
            {perfil.fazenda} · {perfil.municipio}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => aoNavegar('registrar')}
            className="hidden h-12 items-center gap-2 rounded-full bg-amanhecer px-5 font-bold text-white shadow-cartao transition hover:brightness-110 active:scale-[0.98] lg:flex"
          >
            <Plus size={20} aria-hidden="true" />
            Registrar produção de hoje
          </button>
          <Avatar nome={perfil.nome} />
        </div>
      </header>

      {temDemo && (
        <p className="anim-surgir flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl bg-palha/70 px-4 py-2.5 text-sm font-semibold text-terra">
          <Info size={16} className="shrink-0" aria-hidden="true" />
          Você está vendo dados de exemplo.
          <button
            type="button"
            onClick={aoLimparDemo}
            className="font-bold text-pasto underline underline-offset-2 transition hover:text-tinta"
          >
            Limpar dados de exemplo
          </button>
        </p>
      )}

      {carregando ? (
        <Skeleton />
      ) : entradas.length === 0 ? (
        <div className="anim-surgir flex flex-col items-center rounded-3xl bg-nata px-6 py-14 text-center shadow-cartao">
          <Milk size={44} className="text-feno" aria-hidden="true" />
          <p className="mt-4 font-display text-2xl font-semibold text-pasto">
            Seu tanque está esperando
          </p>
          <p className="mt-2 max-w-sm text-terra">
            Registre a produção de hoje e comece a acompanhar o seu leite dia a dia.
          </p>
          <button
            type="button"
            onClick={() => aoNavegar('registrar')}
            className="mt-6 flex h-13 min-h-12 items-center gap-2 rounded-2xl bg-pasto px-6 text-lg font-bold text-leite shadow-cartao transition hover:bg-[#255f43] active:scale-[0.98]"
          >
            <Plus size={20} aria-hidden="true" />
            Registrar produção de hoje
          </button>
        </div>
      ) : (
        <>
          {/* Seletor de período */}
          <div
            role="group"
            aria-label="Período da aferição"
            className="anim-surgir -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
            style={{ animationDelay: '60ms' }}
          >
            {PERIODOS.map((p) => {
              const ativo = periodo === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPeriodo(p.id)}
                  aria-pressed={ativo}
                  className={`h-11 shrink-0 rounded-full border px-4 text-sm font-bold transition ${
                    ativo
                      ? 'border-pasto bg-pasto text-leite'
                      : 'border-feno bg-nata text-terra hover:border-pasto hover:text-tinta'
                  }`}
                >
                  {p.rotulo}
                </button>
              )
            })}
          </div>

          {periodo === 'custom' && (
            <div className="anim-surgir flex flex-wrap items-end gap-3 rounded-2xl bg-nata p-4 shadow-cartao">
              <div>
                <label htmlFor="dt-ini" className="mb-1 block text-sm font-bold text-tinta">
                  De
                </label>
                <input
                  id="dt-ini"
                  type="date"
                  value={custom.ini}
                  max={custom.fim}
                  onChange={(e) => setCustom((c) => ({ ...c, ini: e.target.value }))}
                  className="h-11 rounded-xl border border-feno bg-nata px-3 text-tinta focus:border-pasto"
                />
              </div>
              <div>
                <label htmlFor="dt-fim" className="mb-1 block text-sm font-bold text-tinta">
                  Até
                </label>
                <input
                  id="dt-fim"
                  type="date"
                  value={custom.fim}
                  min={custom.ini}
                  max={hojeISO()}
                  onChange={(e) => setCustom((c) => ({ ...c, fim: e.target.value }))}
                  className="h-11 rounded-xl border border-feno bg-nata px-3 text-tinta focus:border-pasto"
                />
              </div>
              <p className="flex items-center gap-1.5 pb-2.5 text-sm font-semibold text-terra">
                <CalendarDays size={16} aria-hidden="true" />
                {formatarDiaMes(intervalo.ini)} a {formatarDiaMes(intervalo.fim)}
              </p>
            </div>
          )}

          {/* Herói: total do período */}
          <section
            aria-label="Total produzido no período"
            className="anim-surgir rounded-3xl bg-pasto p-6 text-leite shadow-cartao-alto sm:p-8"
            style={{ animationDelay: '120ms' }}
          >
            <p className="text-sm font-bold uppercase tracking-wide text-leite/70">
              Total produzido · {formatarDiaMes(intervalo.ini)} a {formatarDiaMes(intervalo.fim)}
            </p>
            <p className="mt-2 font-display text-6xl font-semibold leading-none sm:text-7xl">
              <NumeroAnimado valor={stats.total} />
              <span className="ml-2 text-3xl font-medium text-leite/70 sm:text-4xl">litros</span>
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              {stats.variacao != null && (
                <span
                  className={`anim-seta inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-bold ${
                    subiu ? 'bg-capim text-white' : 'bg-[#e8b09f] text-[#5f1d0e]'
                  }`}
                >
                  {subiu ? (
                    <TrendingUp size={16} aria-hidden="true" />
                  ) : (
                    <TrendingDown size={16} aria-hidden="true" />
                  )}
                  {subiu ? '+' : '−'}
                  {litrosBR(Math.abs(stats.variacao), 1)}% vs. período anterior
                </span>
              )}
              <span className="text-sm font-semibold text-leite/70">
                {stats.diasRegistrados} {stats.diasRegistrados === 1 ? 'dia registrado' : 'dias registrados'}
              </span>
            </div>
          </section>

          {/* Estatísticas do período */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <CartaoEstatistica Icone={Droplets} rotulo="Média diária" atraso={180}>
              <p className="font-display text-2xl font-semibold text-tinta num-tabular">
                <NumeroAnimado valor={stats.media} decimais={1} />
                <span className="ml-1 text-sm font-medium text-terra">L/dia</span>
              </p>
            </CartaoEstatistica>

            <CartaoEstatistica Icone={Sun} rotulo="Melhor dia" atraso={230}>
              {stats.melhor ? (
                <>
                  <p className="font-display text-2xl font-semibold text-tinta num-tabular">
                    {litrosBR(stats.melhor.litros)}
                    <span className="ml-1 text-sm font-medium text-terra">L</span>
                  </p>
                  <p className="text-xs font-semibold text-terra">
                    {formatarDiaMes(stats.melhor.data)}
                  </p>
                </>
              ) : (
                <p className="text-terra">—</p>
              )}
            </CartaoEstatistica>

            <CartaoEstatistica Icone={CloudRain} rotulo="Pior dia" atraso={280}>
              {stats.pior ? (
                <>
                  <p className="font-display text-2xl font-semibold text-tinta num-tabular">
                    {litrosBR(stats.pior.litros)}
                    <span className="ml-1 text-sm font-medium text-terra">L</span>
                  </p>
                  <p className="text-xs font-semibold text-terra">
                    {formatarDiaMes(stats.pior.data)}
                  </p>
                </>
              ) : (
                <p className="text-terra">—</p>
              )}
            </CartaoEstatistica>

            <CartaoEstatistica Icone={Milk} rotulo="Média por vaca" atraso={330}>
              {stats.porVaca != null ? (
                <>
                  <p className="font-display text-2xl font-semibold text-tinta num-tabular">
                    <NumeroAnimado valor={stats.porVaca} decimais={1} />
                    <span className="ml-1 text-sm font-medium text-terra">L/vaca/dia</span>
                  </p>
                  <p className="text-xs font-semibold text-terra">{perfil.vacas} vacas em lactação</p>
                </>
              ) : (
                <p className="text-sm text-terra">
                  Informe suas vacas em lactação no{' '}
                  <button
                    type="button"
                    onClick={() => aoNavegar('perfil')}
                    className="font-bold text-pasto underline underline-offset-2"
                  >
                    perfil
                  </button>{' '}
                  para ver esta média.
                </p>
              )}
            </CartaoEstatistica>
          </div>

          {/* Meta do período + tanque assinatura */}
          <section
            aria-label="Meta do período"
            className="anim-surgir rounded-3xl bg-nata p-6 shadow-cartao"
            style={{ animationDelay: '380ms' }}
          >
            <div className="flex items-center gap-5 sm:gap-8">
              <div className="h-40 w-32 shrink-0 sm:h-44 sm:w-36">
                <Tanque progresso={progresso} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-sm font-bold text-terra">
                  <Target size={16} aria-hidden="true" />
                  Meta do período
                </p>
                {meta > 0 && !editandoMeta ? (
                  <>
                    <p className="mt-1 font-display text-4xl font-semibold text-pasto num-tabular">
                      <NumeroAnimado valor={Math.min(progresso, 9.99) * 100} />%
                    </p>
                    <div
                      role="progressbar"
                      aria-valuenow={Math.round(Math.min(progresso, 1) * 100)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label="Progresso da meta"
                      className="mt-2 h-3 overflow-hidden rounded-full bg-palha"
                    >
                      <div
                        className="barra-meta h-full rounded-full bg-capim"
                        style={{ width: `${Math.min(progresso, 1) * 100}%` }}
                      />
                    </div>
                    <p className="mt-2 text-sm font-semibold text-terra">
                      {progresso >= 1 ? (
                        <>Meta de {litrosBR(meta)} L alcançada — tanque cheio!</>
                      ) : (
                        <>
                          {litrosBR(stats.total)} de {litrosBR(meta)} L — faltam{' '}
                          {litrosBR(meta - stats.total)} L
                        </>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMetaInput(String(meta))
                        setEditandoMeta(true)
                      }}
                      className="mt-2 min-h-11 text-sm font-bold text-pasto underline underline-offset-2 transition hover:text-tinta"
                    >
                      Alterar meta
                    </button>
                  </>
                ) : (
                  <form onSubmit={definirMeta} className="mt-2">
                    <p className="text-sm text-terra">
                      Quantos litros você quer produzir neste período? O tanque vai
                      enchendo junto com você.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <label htmlFor="meta-litros" className="sr-only">
                        Meta em litros
                      </label>
                      <input
                        id="meta-litros"
                        type="text"
                        inputMode="numeric"
                        value={metaInput}
                        onChange={(e) => setMetaInput(e.target.value)}
                        placeholder="Ex.: 1600"
                        className="h-12 w-32 rounded-xl border border-feno bg-nata px-4 font-bold text-tinta placeholder:font-normal placeholder:text-terra/60 focus:border-pasto"
                      />
                      <button
                        type="submit"
                        className="h-12 rounded-xl bg-pasto px-5 font-bold text-leite transition hover:bg-[#255f43] active:scale-[0.98]"
                      >
                        Definir meta
                      </button>
                      {editandoMeta && (
                        <button
                          type="button"
                          onClick={() => setEditandoMeta(false)}
                          className="h-12 rounded-xl bg-palha px-4 font-bold text-tinta transition hover:bg-feno"
                        >
                          Cancelar
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>

          {/* Gráfico de linha diário */}
          <section
            aria-label="Gráfico da produção diária"
            className="anim-surgir rounded-3xl bg-nata p-5 shadow-cartao sm:p-6"
            style={{ animationDelay: '440ms' }}
          >
            <h2 className="font-display text-xl font-semibold text-pasto">Produção diária</h2>
            <p className="text-sm text-terra">Litros por dia no período escolhido</p>
            <div className="mt-4 h-60">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={serie} margin={{ top: 8, right: 12, bottom: 0, left: -8 }}>
                  <defs>
                    <linearGradient id="grad-leite" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2e8b57" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#2e8b57" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="#ece2cc" strokeWidth={1} />
                  <XAxis
                    dataKey="rotulo"
                    tick={{ fontSize: 11, fill: '#7a5c43', fontWeight: 600 }}
                    tickLine={false}
                    axisLine={{ stroke: '#e3d7bc' }}
                    minTickGap={28}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#7a5c43', fontWeight: 600 }}
                    tickLine={false}
                    axisLine={false}
                    width={44}
                  />
                  <Tooltip content={<TooltipGrafico />} cursor={{ stroke: '#e3d7bc' }} />
                  <Area
                    type="monotone"
                    dataKey="litros"
                    stroke="#2e8b57"
                    strokeWidth={2}
                    fill="url(#grad-leite)"
                    dot={false}
                    activeDot={{ r: 5, fill: '#2e8b57', stroke: '#fffdf6', strokeWidth: 2 }}
                    connectNulls
                    isAnimationActive={!menosMovimento}
                    animationDuration={1200}
                    animationEasing="ease-out"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Comparativo semanal */}
          {semanas.length >= 2 && (
            <section
              aria-label="Comparativo semanal"
              className="anim-surgir rounded-3xl bg-nata p-5 shadow-cartao sm:p-6"
              style={{ animationDelay: '500ms' }}
            >
              <h2 className="font-display text-xl font-semibold text-pasto">
                Comparativo por semana
              </h2>
              <p className="text-sm text-terra">Total de litros em cada semana do período</p>
              <div className="mt-4 h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={semanas} margin={{ top: 8, right: 12, bottom: 0, left: -4 }}>
                    <CartesianGrid vertical={false} stroke="#ece2cc" strokeWidth={1} />
                    <XAxis
                      dataKey="rotulo"
                      tick={{ fontSize: 11, fill: '#7a5c43', fontWeight: 600 }}
                      tickLine={false}
                      axisLine={{ stroke: '#e3d7bc' }}
                      interval="preserveStartEnd"
                      minTickGap={20}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: '#7a5c43', fontWeight: 600 }}
                      tickLine={false}
                      axisLine={false}
                      width={48}
                    />
                    <Tooltip content={<TooltipGrafico />} cursor={{ fill: '#efe6d2', opacity: 0.5 }} />
                    <Bar
                      dataKey="total"
                      fill="#2e8b57"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={24}
                      isAnimationActive={!menosMovimento}
                      animationDuration={900}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}
