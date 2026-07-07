import { useState } from 'react'
import { Pencil, Trash2, MessageSquareText, CalendarSearch } from 'lucide-react'
import { fromISO, litrosBR, nomeMesAno, mesesDisponiveis } from '../dados'

const MESES_CURTOS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const DIAS_SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

export default function Historico({ entradas, aoEditar, aoExcluir }) {
  const [mes, setMes] = useState('todos')
  const [confirmando, setConfirmando] = useState(null)

  const meses = mesesDisponiveis(entradas)
  const filtradas = entradas
    .filter((e) => mes === 'todos' || e.data.startsWith(mes))
    .sort((a, b) => (a.data < b.data ? 1 : -1))

  return (
    <div className="mx-auto max-w-2xl">
      <header className="mb-5">
        <h1 className="font-display text-3xl font-bold text-pasto">Histórico</h1>
        <p className="mt-1 text-terra">Todos os seus lançamentos, do mais novo ao mais antigo.</p>
      </header>

      <div className="mb-5">
        <label htmlFor="filtro-mes" className="mb-1.5 block text-sm font-bold text-tinta">
          Filtrar por mês
        </label>
        <select
          id="filtro-mes"
          value={mes}
          onChange={(e) => setMes(e.target.value)}
          className="h-12 w-full max-w-xs rounded-xl border border-feno bg-nata px-4 font-semibold text-tinta focus:border-pasto"
        >
          <option value="todos">Todos os meses</option>
          {meses.map((m) => (
            <option key={m} value={m}>
              {nomeMesAno(`${m}-01`)}
            </option>
          ))}
        </select>
      </div>

      {filtradas.length === 0 ? (
        <div className="anim-surgir flex flex-col items-center rounded-3xl bg-nata px-6 py-12 text-center shadow-cartao">
          <CalendarSearch size={40} className="text-feno" aria-hidden="true" />
          <p className="mt-4 text-lg font-bold text-tinta">Nenhum lançamento por aqui</p>
          <p className="mt-1 text-terra">
            Quando você registrar a produção, ela aparece nesta lista.
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2.5">
          {filtradas.map((e, i) => {
            const d = fromISO(e.data)
            const emConfirmacao = confirmando === e.id
            return (
              <li
                key={e.id}
                className="anim-surgir rounded-2xl bg-nata p-4 shadow-cartao"
                style={{ animationDelay: `${Math.min(i, 12) * 45}ms` }}
              >
                <div className="flex items-center gap-4">
                  {/* Bloco de data */}
                  <div
                    className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-palha"
                    aria-hidden="true"
                  >
                    <span className="font-display text-xl font-bold leading-none text-pasto num-tabular">
                      {d.getDate()}
                    </span>
                    <span className="text-xs font-bold uppercase text-terra">
                      {MESES_CURTOS[d.getMonth()]}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-display text-2xl font-semibold leading-tight text-tinta num-tabular">
                      {litrosBR(e.litros)}{' '}
                      <span className="text-base font-medium text-terra">litros</span>
                    </p>
                    <p className="truncate text-sm text-terra">
                      {DIAS_SEMANA[d.getDay()]}
                      {e.ordenhas ? ` · ${e.ordenhas} ${e.ordenhas === 1 ? 'ordenha' : 'ordenhas'}` : ''}
                    </p>
                  </div>

                  {/* Ações */}
                  {emConfirmacao ? (
                    <div className="flex items-center gap-2" role="alertdialog" aria-label="Confirmar exclusão">
                      <button
                        type="button"
                        onClick={() => {
                          aoExcluir(e.id)
                          setConfirmando(null)
                        }}
                        className="h-11 rounded-xl bg-erro px-4 text-sm font-bold text-white transition hover:bg-[#96351f]"
                      >
                        Excluir
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmando(null)}
                        className="h-11 rounded-xl bg-palha px-4 text-sm font-bold text-tinta transition hover:bg-feno"
                      >
                        Voltar
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => aoEditar(e.id)}
                        aria-label={`Editar lançamento de ${d.getDate()} de ${MESES_CURTOS[d.getMonth()]}`}
                        className="flex h-11 w-11 items-center justify-center rounded-xl text-terra transition hover:bg-palha hover:text-tinta"
                      >
                        <Pencil size={19} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmando(e.id)}
                        aria-label={`Excluir lançamento de ${d.getDate()} de ${MESES_CURTOS[d.getMonth()]}`}
                        className="flex h-11 w-11 items-center justify-center rounded-xl text-terra transition hover:bg-erro/10 hover:text-erro"
                      >
                        <Trash2 size={19} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {e.obs && (
                  <p className="mt-2.5 flex items-start gap-1.5 rounded-xl bg-leite px-3 py-2 text-sm text-terra">
                    <MessageSquareText size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                    {e.obs}
                  </p>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
