import { useState } from 'react'
import { Milk, X } from 'lucide-react'
import { hojeISO, formatarCurto } from '../dados'

export default function Registrar({ entradas, editando, aoSalvar, aoCancelar }) {
  const [data, setData] = useState(editando?.data ?? hojeISO())
  const [litros, setLitros] = useState(editando ? String(editando.litros) : '')
  const [ordenhas, setOrdenhas] = useState(editando?.ordenhas ?? null)
  const [obs, setObs] = useState(editando?.obs ?? '')
  const [erros, setErros] = useState({})

  const hoje = hojeISO()
  const jaExiste = entradas.find((e) => e.data === data && e.id !== editando?.id)

  function enviar(e) {
    e.preventDefault()
    const novosErros = {}
    const valor = Number(litros.replace(',', '.'))
    if (!litros.trim() || Number.isNaN(valor)) {
      novosErros.litros = 'Informe quantos litros foram produzidos'
    } else if (valor <= 0) {
      novosErros.litros = 'Os litros precisam ser maiores que zero'
    } else if (valor > 100000) {
      novosErros.litros = 'Confere esse número? Parece alto demais'
    }
    if (!data) {
      novosErros.data = 'Escolha a data da produção'
    } else if (data > hoje) {
      novosErros.data = 'A data não pode estar no futuro'
    }
    setErros(novosErros)
    if (Object.keys(novosErros).length) return
    aoSalvar({
      data,
      litros: Math.round(valor * 10) / 10,
      ordenhas,
      obs: obs.trim(),
    })
  }

  return (
    <div className="mx-auto max-w-lg">
      <header className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-pasto">
            {editando ? 'Editar lançamento' : 'Registrar produção'}
          </h1>
          <p className="mt-1 text-terra">
            {editando
              ? 'Ajuste o que precisar e salve de novo.'
              : 'Leva menos de 15 segundos.'}
          </p>
        </div>
        {editando && (
          <button
            type="button"
            onClick={aoCancelar}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-palha text-terra transition hover:text-tinta"
            aria-label="Cancelar edição"
          >
            <X size={20} aria-hidden="true" />
          </button>
        )}
      </header>

      <form onSubmit={enviar} noValidate className="rounded-3xl bg-nata p-6 shadow-cartao">
        {/* Litros — o protagonista */}
        <div>
          <label htmlFor="reg-litros" className="mb-1.5 block text-sm font-bold text-tinta">
            Litros produzidos no dia
          </label>
          <div className="relative">
            <input
              id="reg-litros"
              type="text"
              inputMode="decimal"
              value={litros}
              onChange={(e) => setLitros(e.target.value)}
              placeholder="0"
              autoFocus={!editando}
              className={`h-20 w-full rounded-2xl border-2 bg-leite px-5 pr-14 text-center font-display text-5xl font-semibold text-pasto placeholder:text-feno ${
                erros.litros ? 'border-erro' : 'border-feno focus:border-pasto'
              }`}
              aria-describedby={erros.litros ? 'erro-litros' : undefined}
            />
            <span
              aria-hidden="true"
              className="absolute right-5 top-1/2 -translate-y-1/2 font-display text-2xl font-semibold text-terra"
            >
              L
            </span>
          </div>
          {erros.litros && (
            <p id="erro-litros" role="alert" className="mt-1.5 text-sm font-semibold text-erro">
              {erros.litros}
            </p>
          )}
        </div>

        <div className="mt-5">
          <label htmlFor="reg-data" className="mb-1.5 block text-sm font-bold text-tinta">
            Data
          </label>
          <input
            id="reg-data"
            type="date"
            value={data}
            max={hoje}
            onChange={(e) => setData(e.target.value)}
            className={`h-12 w-full rounded-xl border bg-nata px-4 text-tinta ${
              erros.data ? 'border-erro' : 'border-feno focus:border-pasto'
            }`}
            aria-describedby={erros.data ? 'erro-data' : undefined}
          />
          {erros.data && (
            <p id="erro-data" role="alert" className="mt-1.5 text-sm font-semibold text-erro">
              {erros.data}
            </p>
          )}
          {jaExiste && !erros.data && (
            <p className="mt-1.5 text-sm font-semibold text-amanhecer" role="status">
              Já existe um lançamento em {formatarCurto(data)} ({jaExiste.litros} L). Ao
              salvar, ele será substituído.
            </p>
          )}
        </div>

        <fieldset className="mt-5">
          <legend className="mb-1.5 block text-sm font-bold text-tinta">
            Quantas ordenhas? <span className="font-semibold text-terra">(opcional)</span>
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((n) => {
              const ativo = ordenhas === n
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setOrdenhas(ativo ? null : n)}
                  aria-pressed={ativo}
                  className={`h-12 rounded-xl border font-bold transition ${
                    ativo
                      ? 'border-pasto bg-pasto text-leite'
                      : 'border-feno bg-nata text-terra hover:border-pasto hover:text-tinta'
                  }`}
                >
                  {n} {n === 1 ? 'ordenha' : 'ordenhas'}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="mt-5">
          <label htmlFor="reg-obs" className="mb-1.5 block text-sm font-bold text-tinta">
            Observação <span className="font-semibold text-terra">(opcional)</span>
          </label>
          <input
            id="reg-obs"
            type="text"
            value={obs}
            maxLength={100}
            onChange={(e) => setObs(e.target.value)}
            placeholder="Ex.: vaca doente, chuva forte…"
            className="h-12 w-full rounded-xl border border-feno bg-nata px-4 text-tinta placeholder:text-terra/60 focus:border-pasto"
          />
        </div>

        <button
          type="submit"
          className="mt-7 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-pasto text-lg font-bold text-leite shadow-cartao transition hover:bg-[#255f43] active:scale-[0.98]"
        >
          <Milk size={22} aria-hidden="true" />
          {editando ? 'Salvar alterações' : 'Salvar produção'}
        </button>
      </form>
    </div>
  )
}
