import { useState } from 'react'
import { Plus } from 'lucide-react'
import { gerarDadosDemo } from './dados'
import Nav from './components/Nav'
import Onboarding from './components/Onboarding'
import Dashboard from './components/Dashboard'
import Registrar from './components/Registrar'
import Historico from './components/Historico'
import Perfil from './components/Perfil'
import Celebracao from './components/Celebracao'

function novoId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export default function App() {
  // Tudo em memória: nada é gravado no aparelho.
  const [perfil, setPerfil] = useState(null)
  const [entradas, setEntradas] = useState(gerarDadosDemo)
  const [meta, setMeta] = useState(1600)
  const [tela, setTela] = useState('inicio')
  const [editando, setEditando] = useState(null)
  const [celebrar, setCelebrar] = useState(null)

  const temDemo = entradas.some((e) => e.id.startsWith('demo-'))

  function navegar(destino) {
    if (destino !== 'registrar') setEditando(null)
    setTela(destino)
    window.scrollTo({ top: 0 })
  }

  function salvarLancamento(dados) {
    setEntradas((prev) => {
      const semAntigos = prev.filter(
        (e) => e.id !== editando?.id && e.data !== dados.data
      )
      return [...semAntigos, { id: editando?.id ?? novoId(), ...dados }]
    })
    setEditando(null)
    setCelebrar({ litros: dados.litros, data: dados.data })
  }

  function terminarCelebracao() {
    setCelebrar(null)
    setTela('inicio')
    window.scrollTo({ top: 0 })
  }

  function editarLancamento(id) {
    const entrada = entradas.find((e) => e.id === id)
    if (!entrada) return
    setEditando(entrada)
    setTela('registrar')
    window.scrollTo({ top: 0 })
  }

  function excluirLancamento(id) {
    setEntradas((prev) => prev.filter((e) => e.id !== id))
  }

  function limparDemo() {
    setEntradas((prev) => prev.filter((e) => !e.id.startsWith('demo-')))
    setMeta(null)
  }

  if (!perfil) {
    return <Onboarding aoCriar={setPerfil} />
  }

  return (
    <div className="min-h-screen bg-leite">
      <Nav tela={tela} aoNavegar={navegar} nomeFazenda={perfil.fazenda} />

      <main className="px-4 pb-28 pt-6 sm:px-6 lg:ml-60 lg:px-10 lg:pb-12 lg:pt-8">
        <div key={tela} className="tela mx-auto max-w-5xl">
          {tela === 'inicio' && (
            <Dashboard
              perfil={perfil}
              entradas={entradas}
              meta={meta}
              aoDefinirMeta={setMeta}
              aoNavegar={navegar}
              temDemo={temDemo}
              aoLimparDemo={limparDemo}
            />
          )}
          {tela === 'registrar' && (
            <Registrar
              key={editando?.id ?? 'novo'}
              entradas={entradas}
              editando={editando}
              aoSalvar={salvarLancamento}
              aoCancelar={() => navegar('historico')}
            />
          )}
          {tela === 'historico' && (
            <Historico
              entradas={entradas}
              aoEditar={editarLancamento}
              aoExcluir={excluirLancamento}
            />
          )}
          {tela === 'perfil' && (
            <Perfil
              perfil={perfil}
              aoSalvar={setPerfil}
              temDadosDemo={temDemo}
              aoLimparDemo={limparDemo}
              totalLancamentos={entradas.length}
            />
          )}
        </div>
      </main>

      {/* Botão flutuante — sempre à mão no celular */}
      {tela !== 'registrar' && (
        <button
          type="button"
          onClick={() => navegar('registrar')}
          className="fixed bottom-20 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-amanhecer px-5 font-bold text-white shadow-cartao-alto transition hover:brightness-110 active:scale-[0.97] lg:hidden"
        >
          <Plus size={22} aria-hidden="true" />
          Registrar hoje
        </button>
      )}

      {celebrar && (
        <Celebracao
          litros={celebrar.litros}
          data={celebrar.data}
          aoTerminar={terminarCelebracao}
        />
      )}
    </div>
  )
}
