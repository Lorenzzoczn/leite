import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { LogoMarca } from './Nav'

export default function Onboarding({ aoCriar }) {
  const [nome, setNome] = useState('')
  const [fazenda, setFazenda] = useState('')
  const [municipio, setMunicipio] = useState('')
  const [vacas, setVacas] = useState('')
  const [erros, setErros] = useState({})

  function enviar(e) {
    e.preventDefault()
    const novosErros = {}
    if (!nome.trim()) novosErros.nome = 'Conta pra gente o seu nome'
    if (!fazenda.trim()) novosErros.fazenda = 'Qual o nome da sua propriedade?'
    if (!municipio.trim()) novosErros.municipio = 'Informe o município e o estado'
    setErros(novosErros)
    if (Object.keys(novosErros).length) return
    aoCriar({
      nome: nome.trim(),
      fazenda: fazenda.trim(),
      municipio: municipio.trim(),
      vacas: vacas ? Math.max(1, Math.round(Number(vacas))) : null,
    })
  }

  const campo =
    'h-12 w-full rounded-xl border border-feno bg-nata px-4 text-tinta placeholder:text-terra/60 focus:border-pasto'

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-leite px-5 py-10">
      <div className="w-full max-w-md">
        <div className="anim-surgir flex flex-col items-center text-center">
          <LogoMarca />
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-pasto">
            Seu leite, na palma da mão
          </h1>
          <p className="mt-3 max-w-sm text-lg text-terra">
            Registre a ordenha do dia em segundos e veja sua produção crescer.
          </p>
        </div>

        <form
          onSubmit={enviar}
          noValidate
          className="anim-surgir mt-8 rounded-3xl bg-nata p-6 shadow-cartao"
          style={{ animationDelay: '0.15s' }}
        >
          <div className="flex flex-col gap-4">
            <div>
              <label htmlFor="ob-nome" className="mb-1.5 block text-sm font-bold text-tinta">
                Seu nome
              </label>
              <input
                id="ob-nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex.: João Batista"
                autoComplete="name"
                className={campo}
              />
              {erros.nome && (
                <p role="alert" className="mt-1 text-sm font-semibold text-erro">
                  {erros.nome}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="ob-fazenda" className="mb-1.5 block text-sm font-bold text-tinta">
                Nome da propriedade
              </label>
              <input
                id="ob-fazenda"
                type="text"
                value={fazenda}
                onChange={(e) => setFazenda(e.target.value)}
                placeholder="Ex.: Sítio Boa Esperança"
                className={campo}
              />
              {erros.fazenda && (
                <p role="alert" className="mt-1 text-sm font-semibold text-erro">
                  {erros.fazenda}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="ob-municipio" className="mb-1.5 block text-sm font-bold text-tinta">
                Município / UF
              </label>
              <input
                id="ob-municipio"
                type="text"
                value={municipio}
                onChange={(e) => setMunicipio(e.target.value)}
                placeholder="Ex.: Patos de Minas / MG"
                className={campo}
              />
              {erros.municipio && (
                <p role="alert" className="mt-1 text-sm font-semibold text-erro">
                  {erros.municipio}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="ob-vacas" className="mb-1.5 block text-sm font-bold text-tinta">
                Vacas em lactação{' '}
                <span className="font-semibold text-terra">(se quiser informar)</span>
              </label>
              <input
                id="ob-vacas"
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
            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-pasto text-lg font-bold text-leite shadow-cartao transition hover:bg-[#255f43] active:scale-[0.98]"
          >
            Começar
            <ArrowRight size={20} aria-hidden="true" />
          </button>
          <p className="mt-3 text-center text-sm text-terra">
            Sem senha, sem cadastro complicado.
          </p>
        </form>
      </div>
    </main>
  )
}
