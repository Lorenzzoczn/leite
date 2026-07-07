import { useState } from 'react'
import { Check, Eraser } from 'lucide-react'
import Avatar from './Avatar'

export default function Perfil({ perfil, aoSalvar, temDadosDemo, aoLimparDemo, totalLancamentos }) {
  const [nome, setNome] = useState(perfil.nome)
  const [fazenda, setFazenda] = useState(perfil.fazenda)
  const [municipio, setMunicipio] = useState(perfil.municipio)
  const [vacas, setVacas] = useState(perfil.vacas ?? '')
  const [erros, setErros] = useState({})
  const [salvo, setSalvo] = useState(false)

  function enviar(e) {
    e.preventDefault()
    const novosErros = {}
    if (!nome.trim()) novosErros.nome = 'O nome não pode ficar vazio'
    if (!fazenda.trim()) novosErros.fazenda = 'A propriedade não pode ficar vazia'
    if (!municipio.trim()) novosErros.municipio = 'Informe o município e o estado'
    setErros(novosErros)
    if (Object.keys(novosErros).length) return
    aoSalvar({
      nome: nome.trim(),
      fazenda: fazenda.trim(),
      municipio: municipio.trim(),
      vacas: vacas ? Math.max(1, Math.round(Number(vacas))) : null,
    })
    setSalvo(true)
    setTimeout(() => setSalvo(false), 2200)
  }

  const campo =
    'h-12 w-full rounded-xl border border-feno bg-nata px-4 text-tinta placeholder:text-terra/60 focus:border-pasto'

  return (
    <div className="mx-auto max-w-lg">
      <header className="mb-6 flex items-center gap-4">
        <Avatar nome={nome || perfil.nome} tamanho={64} />
        <div>
          <h1 className="font-display text-3xl font-bold text-pasto">Meu Perfil</h1>
          <p className="text-terra">
            {totalLancamentos > 0
              ? `${totalLancamentos} ${totalLancamentos === 1 ? 'dia registrado' : 'dias registrados'} até agora`
              : 'Seus dados ficam só neste aparelho, durante a sessão.'}
          </p>
        </div>
      </header>

      <form onSubmit={enviar} noValidate className="rounded-3xl bg-nata p-6 shadow-cartao">
        <div className="flex flex-col gap-4">
          <div>
            <label htmlFor="pf-nome" className="mb-1.5 block text-sm font-bold text-tinta">
              Seu nome
            </label>
            <input
              id="pf-nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className={campo}
            />
            {erros.nome && (
              <p role="alert" className="mt-1 text-sm font-semibold text-erro">
                {erros.nome}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="pf-fazenda" className="mb-1.5 block text-sm font-bold text-tinta">
              Nome da propriedade
            </label>
            <input
              id="pf-fazenda"
              type="text"
              value={fazenda}
              onChange={(e) => setFazenda(e.target.value)}
              className={campo}
            />
            {erros.fazenda && (
              <p role="alert" className="mt-1 text-sm font-semibold text-erro">
                {erros.fazenda}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="pf-municipio" className="mb-1.5 block text-sm font-bold text-tinta">
              Município / UF
            </label>
            <input
              id="pf-municipio"
              type="text"
              value={municipio}
              onChange={(e) => setMunicipio(e.target.value)}
              className={campo}
            />
            {erros.municipio && (
              <p role="alert" className="mt-1 text-sm font-semibold text-erro">
                {erros.municipio}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="pf-vacas" className="mb-1.5 block text-sm font-bold text-tinta">
              Vacas em lactação{' '}
              <span className="font-semibold text-terra">(usado na média por vaca)</span>
            </label>
            <input
              id="pf-vacas"
              type="number"
              min="1"
              inputMode="numeric"
              value={vacas}
              onChange={(e) => setVacas(e.target.value)}
              placeholder="Ex.: 18"
              className={campo}
            />
          </div>
        </div>

        <button
          type="submit"
          className={`mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-lg font-bold shadow-cartao transition active:scale-[0.98] ${
            salvo ? 'bg-capim text-white' : 'bg-pasto text-leite hover:bg-[#255f43]'
          }`}
        >
          {salvo && <Check size={22} aria-hidden="true" />}
          {salvo ? 'Perfil salvo!' : 'Salvar perfil'}
        </button>
      </form>

      {temDadosDemo && (
        <div className="mt-5 rounded-3xl border border-feno bg-nata/60 p-5">
          <p className="text-sm text-terra">
            O app veio com dados de exemplo para você conhecer os gráficos. Quando quiser
            começar do zero, é só limpar.
          </p>
          <button
            type="button"
            onClick={aoLimparDemo}
            className="mt-3 flex h-11 items-center gap-2 rounded-xl border border-erro/40 px-4 text-sm font-bold text-erro transition hover:bg-erro/10"
          >
            <Eraser size={17} aria-hidden="true" />
            Limpar dados de exemplo
          </button>
        </div>
      )}
    </div>
  )
}
